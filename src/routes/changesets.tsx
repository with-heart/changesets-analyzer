import { type NewChangeset } from '@changesets/types'
import lorem from '@loremipsum/core'
import { TextAttributes } from '@opentui/core'
import { useRenderer, type BoxProps } from '@opentui/react'
import { createFileRoute } from '@tanstack/react-router'
import { humanId } from 'human-id'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export const Route = createFileRoute('/changesets')({
  component: RouteComponent,
})

const summary = `
# \`${humanId({ capitalize: false, separator: '-' })}\`

${lorem.generateSentences()}

## ${lorem.generateWords(3, true)}

${lorem.generateParagraphs()}

## ${lorem.generateWords(3, true)}

${lorem.generateList()}
`.trim()

const changeset: NewChangeset = {
  id: humanId({ capitalize: false, separator: '-' }),
  releases: [
    {
      name: '@some-org/pkg-a',
      type: 'patch',
    },
    {
      name: '@some-org/pkg-b',
      type: 'minor',
    },
    {
      name: '@some-org/pkg-c',
      type: 'minor',
    },
  ],
  summary,
}

function RouteComponent() {
  const renderer = useRenderer()

  useEffect(() => {
    renderer.console.show()
  }, [])

  return (
    <TableBox>
      <ColumnBox>
        <CellBox>Emoji</CellBox>
        <CellBox>🎉</CellBox>
        <CellBox>🚀</CellBox>
      </ColumnBox>

      <ColumnBox>
        <CellBox>Name</CellBox>
        <CellBox>Party</CellBox>
        <CellBox>Rocket</CellBox>
      </ColumnBox>
    </TableBox>
  )

  // return (
  //   <box>
  //     <Changeset changeset={changeset} />
  //   </box>
  // )
}

function Changeset({ changeset }: { changeset: NewChangeset }) {
  return (
    <box
      style={{
        border: true,
        paddingLeft: 1,
        paddingRight: 1,
        paddingBottom: 1,
        gap: 1,
      }}
    >
      <text attributes={TextAttributes.BOLD | TextAttributes.UNDERLINE}>
        {changeset.id}
      </text>

      <box>
        <text attributes={TextAttributes.UNDERLINE}>Releases</text>
        <scrollbox maxHeight={4}>
          {changeset.releases.map((release) => (
            <text key={release.name}>
              &bull; {release.name} ({release.type})
            </text>
          ))}
        </scrollbox>
      </box>

      <box>
        <text attributes={TextAttributes.UNDERLINE}>Summary</text>
        <scrollbox
          maxHeight={8}
          style={{
            border: true,
            borderColor: '#333',
            paddingLeft: 1,
          }}
        >
          <text>{changeset.summary}</text>
        </scrollbox>
      </box>
    </box>
  )
}

let id = 0

interface ChildCountContext {
  children: Array<number>
  register: () => number
  unregister: (id: number) => void
}

const ChildCountContext = createContext<ChildCountContext>(
  undefined as unknown as ChildCountContext,
)

function ChildCountProvider(props: { children: ReactNode }) {
  const [children, setChildren] = useState<Array<number>>([])

  const unregister = useCallback(
    (id: number) => () => {
      setChildren((children) => children.filter((childId) => childId !== id))
    },
    [],
  )

  const register = useCallback(() => {
    const nextId = id++
    setChildren((children) => [...children, nextId])
    return nextId
  }, [])

  return (
    <ChildCountContext
      {...props}
      value={{
        children: children,
        register,
        unregister,
      }}
    />
  )
}

function useChild(): { isFirstChild: boolean; isLastChild: boolean } {
  const { children, register, unregister } = useContext(ChildCountContext)
  const id = register()

  console.log(id)

  useEffect(() => {
    return () => unregister(id)
  }, [])

  return {
    isFirstChild: id === children[0],
    isLastChild: id === children[children.length - 1],
  }
}

function TableBox({ children, ...props }: BoxProps) {
  return (
    <ChildCountProvider>
      <box
        {...props}
        style={{
          ...props.style,
          flexDirection: 'row',
        }}
      >
        {children}
      </box>
    </ChildCountProvider>
  )
}

function ColumnBox(props: BoxProps) {
  const { isFirstChild } = useChild()

  return (
    <ChildCountProvider>
      <box
        {...props}
        style={{
          ...props.style,
          flexDirection: 'column',
          border: isFirstChild ? ['top', 'bottom', 'left'] : true,
          borderColor: '#888',
          customBorderChars:
            isFirstChild ? undefined : (
              {
                topLeft: '┬',
                topRight: '┐',
                bottomLeft: '┴',
                bottomRight: '┘',
                horizontal: '─',
                vertical: '│',
                topT: '┬',
                bottomT: '┴',
                leftT: '├',
                rightT: '┤',
                cross: '┼',
              }
            ),
        }}
      />
    </ChildCountProvider>
  )
}

function CellBox({ children, ...props }: BoxProps) {
  const { isLastChild } = useChild()

  return isLastChild ?
      <text>{children}</text>
    : <box
        {...props}
        style={{
          ...props.style,
          border: ['bottom'],
          borderColor: '#888',
        }}
      >
        <text
          style={{
            paddingLeft: 1,
            paddingRight: 1,
          }}
        >
          {children}
        </text>
      </box>
}
