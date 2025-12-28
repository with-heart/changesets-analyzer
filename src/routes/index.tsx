import { TextAttributes } from '@opentui/core'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <box justifyContent="center" alignItems="center" gap={1}>
        <ascii-font font="tiny" text="Changesets Analyzer" />
        <text>
          <span attributes={TextAttributes.DIM}>
            an interactive changesets experience, created by{' '}
            <span attributes={TextAttributes.BOLD | TextAttributes.UNDERLINE}>
              with-heart
            </span>
          </span>
        </text>
      </box>
    </box>
  )
}
