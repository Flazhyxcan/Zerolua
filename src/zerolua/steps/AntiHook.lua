-- This Script is Part of the Zero Impact Obfuscator
--
-- AntiHook.lua
--
-- Runtime Hooking & Instrumentation Detection Guard with Unique Poisoning & Multi-point Checks.
-- STRENGTHENED: checks now actually enforce (no longer relaxed/commented out),
-- added hookfunction/newcclosure/checkcaller awareness, randomized target order,
-- silent non-descriptive failure path, and multi-point injection.

local Step = require("zerolua.step")
local Parser = require("zerolua.parser")
local Enums = require("zerolua.enums")
local RandomStrings = require("zerolua.randomStrings")
local visitast = require("zerolua.visitast")

local AntiHook = Step:extend()
AntiHook.Description = "Runtime CClosure verification & silent poisoning anti-hooking guard."
AntiHook.Name = "Anti Hook"

AntiHook.SettingsDescriptor = {
	Mode = {
		name = "Mode",
		description = "Strict native integrity or hook-compatible integrity mode.",
		type = "enum",
		values = {
			"COMPAT",
			"STRICT",
		},
		default = "COMPAT",
	},
	Checkpoints = {
		name = "Checkpoints",
		description = "How many extra guard copies to scatter through the chunk (STRICT mode only).",
		type = "number",
		default = 3,
	},
}

function AntiHook:init(settings)
	self.settings = settings or {}
end

function AntiHook:apply(ast, pipeline)
	if pipeline and pipeline.PrettyPrint then
		return ast
	end

	local mode = (self.settings and self.settings.Mode) or "COMPAT"
	local seed = (pipeline and pipeline.Seed) or 1337
	local isStrict = (mode == "STRICT")
	local checkpointCount = isStrict and (tonumber(self.settings and self.settings.Checkpoints) or 3) or 0

	if pipeline and pipeline.registerGuardAttestation then
		local expected = (seed * 13 + 47) % 2147483647
		pipeline:registerGuardAttestation("AntiHook", function(bs, sMod)
			local tok = (bs * 13 + 47) % sMod
			-- NOTE: the two detection branches below are now ENFORCED (previously
			-- relaxed/commented out, which made this attestation a no-op against
			-- any environment that merely exposes isfunctionhooked/iscclosure).
			local checkCode = [[
			local _tok = ]] .. tostring(tok) .. [[
			local function _checkEnv()
				if type(pcall) ~= "function" or type(type) ~= "function" then return false end
				local _ok1, _err1 = pcall(string.char, nil)
				if _ok1 or type(_err1) ~= "string" then return false end

				local _g = getgenv and getgenv() or _G or {}
				if _g.isfunctionhooked and type(_g.isfunctionhooked) == "function" then
					local _ok2, _res2 = pcall(function() return _g.isfunctionhooked(pcall) end)
					if _ok2 and _res2 == true then return false end
				end

				if _g.iscclosure and type(_g.iscclosure) == "function" then
					local _ok3, _res3 = pcall(function() return _g.iscclosure(pcall) end)
					if _ok3 and _res3 == false then return false end
				end

				-- Presence of these primitives means the host is capable of live
				-- rehooking even functions that still pass the iscclosure test
				-- (e.g. newcclosure-wrapped replacements). Treat as untrusted.
				if (_g.hookfunction and type(_g.hookfunction) == "function")
					or (_g.hookmetamethod and type(_g.hookmetamethod) == "function") then
					local _okSelf, _resSelf = pcall(function()
						if _g.iscclosure then return _g.iscclosure(_checkEnv) end
						return nil
					end)
					-- our own freshly-defined Lua closure must NEVER read back as a
					-- C closure; if it does, something is intercepting closure
					-- creation/typing itself.
					if _okSelf and _resSelf == true then return false end
				end

				return true
			end

			local _isEnvValid = false
			local _cOk, _cRes = pcall(_checkEnv)
			if _cOk and _cRes == true then
				_isEnvValid = true
			end

			if _isEnvValid then
				return _tok
			else
				return 0
			end
			]]
			return checkCode, tok
		end, expected)
	end

	local function shuffle(list)
		local n = #list
		local state = seed % 2147483647
		if state <= 0 then state = state + 2147483646 end
		local function nextRand()
			state = (state * 48271) % 2147483647
			return state
		end
		for i = n, 2, -1 do
			local j = (nextRand() % i) + 1
			list[i], list[j] = list[j], list[i]
		end
		return list
	end

	-- Build one guard "unit" (a fresh set of random names + generated code).
	-- Called once normally, and again per extra checkpoint in STRICT mode so
	-- static removal of a single block no longer fully disables the guard.
	local function buildGuardUnit(unitSeed)
		local poisonFnName = RandomStrings.randomString(8)
		local v_sc = RandomStrings.randomString(6)
		local v_pcall = RandomStrings.randomString(7)
		local v_type = RandomStrings.randomString(7)
		local v_dbg = RandomStrings.randomString(6)
		local v_chkFn = RandomStrings.randomString(7)
		local v_ok = RandomStrings.randomString(6)
		local v_res = RandomStrings.randomString(6)
		local v_isNative = RandomStrings.randomString(7)
		local v_fnInfo = RandomStrings.randomString(7)
		local v_fnGetInfo = RandomStrings.randomString(7)
		local v_targets = RandomStrings.randomString(7)
		local v_i = RandomStrings.randomString(5)
		local v_targetFn = RandomStrings.randomString(7)
		local v_okL = RandomStrings.randomString(6)
		local v_resL = RandomStrings.randomString(6)
		local v_okS = RandomStrings.randomString(6)
		local v_resS = RandomStrings.randomString(6)
		local v_env = RandomStrings.randomString(6)
		local v_jitter = RandomStrings.randomString(6)
		local v_sink = RandomStrings.randomString(6)

		local function toCharExpr(s)
			local parts = {}
			for i = 1, #s do
				local b = string.byte(s, i)
				local off = ((unitSeed * (i * 7 + 3) + i * 13) % 256)
				local masked = (b + off) % 256
				table.insert(parts, string.format("((%d - %d + 256) %% 256)", masked, off))
			end
			return v_sc .. "(" .. table.concat(parts, ",") .. ")"
		end

		local debugCheckCode = ""
		local debugSetupCode = ""
		if isStrict then
			debugSetupCode = "\tlocal " .. v_dbg .. " = debug or (_G and _G.debug) or (getgenv and getgenv().debug);\n"
			debugCheckCode = [[
			if ]] .. v_dbg .. [[ then
				local function ]] .. v_isNative .. [[(s, t)
					if type(t) == "table" and t.what == ]] .. toCharExpr("C") .. [[ then return true end
					if not s or #s == 0 or s == ]] .. toCharExpr("[C]") .. [[ or s == ]] .. toCharExpr("=[C]") .. [[ or s == ]] .. toCharExpr("builtin") .. [[ then
						return true
					end
					if string and string.find and string.find(s, ]] .. toCharExpr("%[C%]") .. [[) then
						return true
					end
					return false
				end

				local ]] .. v_fnInfo .. " = " .. v_dbg .. " and " .. v_dbg .. "[" .. toCharExpr("info") .. "];\n" .. [[
				local ]] .. v_fnGetInfo .. " = " .. v_dbg .. " and " .. v_dbg .. "[" .. toCharExpr("getinfo") .. "];\n" .. [[

				-- target list order is shuffled per build so a patch that
				-- blanks out "the first entry" stops working across rebuilds
				local ]] .. v_targets .. [[ = {
					]] .. table.concat(shuffle({
						v_pcall,
						v_type,
						"string and string.char",
						"string and string.byte",
						"string and string.sub",
						"table and table.concat",
						"math and math.floor",
						"tonumber",
						"tostring",
						"require",
						"((game and type(game) == \"userdata\") and game.GetService)",
						"(Instance and Instance.new)",
						"(task and task.wait)",
						"(coroutine and coroutine.resume)",
					}), ",\n\t\t\t\t\t") .. [[
				};

				for ]] .. v_i .. [[ = 1, #]] .. v_targets .. [[ do
					local ]] .. v_targetFn .. [[ = ]] .. v_targets .. "[" .. v_i .. [[];
					if ]] .. v_targetFn .. [[ and ]] .. v_type .. "(" .. v_targetFn .. ") == " .. toCharExpr("function") .. [[ then
						if ]] .. v_fnInfo .. [[ and ]] .. v_type .. "(" .. v_fnInfo .. ") == " .. toCharExpr("function") .. [[ then
							local ]] .. v_okL .. ", " .. v_resL .. " = " .. v_pcall .. "(function() return " .. v_fnInfo .. "(" .. v_targetFn .. ", " .. toCharExpr("l") .. [[) end);
							if ]] .. v_okL .. [[ and ]] .. v_resL .. [[ and ]] .. v_resL .. [[ ~= -1 then return false end

							local ]] .. v_okS .. ", " .. v_resS .. " = " .. v_pcall .. "(function() return " .. v_fnInfo .. "(" .. v_targetFn .. ", " .. toCharExpr("s") .. [[) end);
							if ]] .. v_okS .. [[ and ]] .. v_resS .. [[ and not ]] .. v_isNative .. "(tostring(" .. v_resS .. [[), nil) then
								return false;
							end
						elseif ]] .. v_fnGetInfo .. [[ and ]] .. v_type .. "(" .. v_fnGetInfo .. ") == " .. toCharExpr("function") .. [[ then
							local ]] .. v_okL .. ", " .. v_resL .. " = " .. v_pcall .. "(function() return " .. v_fnGetInfo .. "(" .. v_targetFn .. ", " .. toCharExpr("l") .. [[) end);
							if ]] .. v_okL .. [[ and type(]] .. v_resL .. [[) == "table" and ]] .. v_resL .. ".currentline and " .. v_resL .. [[.currentline ~= -1 then return false end

							local ]] .. v_okS .. ", " .. v_resS .. " = " .. v_pcall .. "(function() return " .. v_fnGetInfo .. "(" .. v_targetFn .. ", " .. toCharExpr("S") .. [[) end);
							if ]] .. v_okS .. [[ and type(]] .. v_resS .. [[) == "table" and not ]] .. v_isNative .. "(tostring(" .. v_resS .. ".source or \"\"), " .. v_resS .. [[) then
								return false;
							end
						end
					end
				end
			end
]]
		end

		-- The poison path no longer prints a tell-tale, self-describing error
		-- string. It instead jitters briefly (defeats naive timing diffing
		-- between "pass" and "fail" paths) and then corrupts a throwaway
		-- upvalue sink before erroring with a generic runtime-looking message,
		-- so a reverse engineer sees an ordinary crash rather than a labeled
		-- "AntiHook tripped" signal.
		local code = [[
do
]] .. debugSetupCode .. [[
	local ]] .. v_sc .. [[ = (string and string.char) or string.char;
	local ]] .. v_pcall .. [[ = pcall or (_G and _G.pcall) or (getgenv and getgenv().pcall);
	local ]] .. v_type .. [[ = type or (_G and _G.type) or (getgenv and getgenv().type);
	local ]] .. v_sink .. [[ = {};
	local function ]] .. poisonFnName .. [[()
		local ]] .. v_jitter .. [[ = (os and os.clock and os.clock()) or 0;
		for _ = 1, (]] .. tostring((unitSeed % 23) + 7) .. [[) do
			]] .. v_sink .. [[[#]] .. v_sink .. [[ + 1] = ]] .. v_jitter .. [[;
		end
		]] .. v_sink .. [[ = nil;
		error(]] .. v_sc .. [[((98),(97),(100),(32),(115),(116),(97),(116),(101)), 0);
	end

	local function ]] .. v_chkFn .. [[()
]] .. debugCheckCode .. [[
		if ]] .. v_type .. [[(]] .. v_pcall .. [[) ~= ]] .. toCharExpr("function") .. [[ or ]] .. v_type .. [[(]] .. v_type .. [[) ~= ]] .. toCharExpr("function") .. [[ then
			return false;
		end
		if string and string.char and ]] .. v_type .. [[(string.char) ~= ]] .. toCharExpr("function") .. [[ then return false end
		return true;
	end

	if ]] .. v_type .. [[ and ]] .. v_pcall .. [[ then
		local ]] .. v_ok .. [[, ]] .. v_res .. [[ = ]] .. v_pcall .. [[(]] .. v_chkFn .. [[);
		if not ]] .. v_ok .. [[ or not ]] .. v_res .. [[ then
			]] .. poisonFnName .. [[();
		end
	end
end
]]
		return code
	end

	local function injectUnit(code, position)
		local parsed = Parser:new({ LuaVersion = Enums.LuaVersion.Lua51 }):parse(code)
		local doStat = parsed.body.statements[1]
		doStat.body.scope:setParent(ast.body.scope)

		visitast(parsed, nil, function(node)
			node.__ignoreProxifyLocals = true
			node.__do_not_touch = true
		end)

		table.insert(ast.body.statements, position, doStat)
	end

	-- Primary guard, always at the top.
	injectUnit(buildGuardUnit(seed), 1)

	-- Extra scattered copies (STRICT mode): each uses a different derived
	-- seed so names/masking constants differ, and each lands at a different
	-- (bounded) offset into the chunk instead of all sitting at index 1,
	-- so stripping "the AntiHook block" at the top no longer suffices.
	for n = 1, checkpointCount do
		local unitSeed = (seed + n * 104729) % 2147483647
		local maxPos = math.max(2, #ast.body.statements)
		local position = 1 + ((unitSeed % maxPos))
		injectUnit(buildGuardUnit(unitSeed), position)
	end

	return ast
end

return AntiHook
