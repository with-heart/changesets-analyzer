import { TextAttributes } from '@opentui/core'
import { useKeyboard, useRenderer } from '@opentui/react'
import {
  createRootRoute,
  Outlet,
  useRouter,
  useRouterState,
} from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})

function NotFound() {
  return (
    <box alignItems="center" justifyContent="center" flexGrow={1}>
      <text fg="red" attributes={TextAttributes.BOLD}>
        Screen Not Found
      </text>
    </box>
  )
}

function RootLayout() {
  const router = useRouter()
  const renderer = useRenderer()
  const routerState = useRouterState()
  const currentPath = routerState.location.pathname

  useKeyboard((event) => {
    if (event.name === '1') router.navigate({ to: '/' })
    if (event.name === 'q') renderer.destroy()
  })

  return (
    <box flexDirection="column" flexGrow={1}>
      <box
        flexDirection="row"
        justifyContent="space-between"
        paddingLeft={1}
        paddingRight={1}
        border={['bottom']}
      >
        <text attributes={TextAttributes.BOLD}>Changesets Analyzer</text>
        <text attributes={TextAttributes.DIM}>Current: {currentPath}</text>
      </box>

      <box flexGrow={1} padding={1}>
        <Outlet />
      </box>
    </box>
  )
}
