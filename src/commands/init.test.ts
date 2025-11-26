import { describe, it, expect, vi, afterEach } from 'vitest'
import { runInit } from './init'
import { existsSync, unlinkSync, rmdirSync } from 'fs'
import { join } from 'path'

describe('runInit', () => {
    const cursorRulesPath = '.cursorrules'
    const domainDir = '.domain'

    afterEach(() => {
        if (existsSync(cursorRulesPath)) unlinkSync(cursorRulesPath)
        if (existsSync(domainDir)) rmdirSync(domainDir, { recursive: true })
        if (existsSync('.claude')) rmdirSync('.claude', { recursive: true })
        if (existsSync('.cursor')) rmdirSync('.cursor', { recursive: true })
    })

    it('should create .cursorrules, .domain directory, and command files', () => {
        runInit()

        expect(existsSync(cursorRulesPath)).toBe(true)
        expect(existsSync(domainDir)).toBe(true)
        expect(existsSync('.claude/commands/dd-analyze.md')).toBe(true)
        expect(existsSync('.cursor/commands/dd-analyze.md')).toBe(true)
    })
})
