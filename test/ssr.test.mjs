import assert from 'node:assert/strict'
import test from 'node:test'

test('the toolbar can be imported without a DOM', async () => {
  const {default: MarkdownToolbarElement} = await import('../dist/index.js')
  assert.equal(typeof MarkdownToolbarElement, 'function')
})
