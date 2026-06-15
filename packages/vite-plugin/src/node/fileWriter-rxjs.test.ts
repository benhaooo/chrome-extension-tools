import { describe, expect, test } from 'vitest'
import { ViteDevServer } from 'vite'
import { resolveFileInput } from './fileWriter-rxjs'

const server = {
  config: {
    root: '/repo/apps/extension',
  },
} as ViteDevServer

describe('resolveFileInput', () => {
  test('resolves root-relative Vite urls against the project root', () => {
    expect(resolveFileInput(server, '/src/assets/icon.svg')).toBe(
      '/repo/apps/extension/src/assets/icon.svg',
    )
  })

  test('resolves /@fs/ urls to absolute POSIX file paths', () => {
    expect(
      resolveFileInput(
        server,
        '/@fs/Users/me/repo/packages/shared/src/assets/icon.svg',
      ),
    ).toBe('/Users/me/repo/packages/shared/src/assets/icon.svg')
  })

  test('resolves /@fs/ urls to absolute Windows file paths', () => {
    expect(
      resolveFileInput(
        server,
        '/@fs/C:/repo/packages/shared/src/assets/icon.svg',
      ),
    ).toBe('C:/repo/packages/shared/src/assets/icon.svg')
  })

  test('keeps relative ids unchanged', () => {
    expect(resolveFileInput(server, 'src/content.ts-loader.js')).toBe(
      'src/content.ts-loader.js',
    )
  })
})
