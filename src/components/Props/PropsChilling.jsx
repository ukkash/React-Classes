function GrandChild() {
    return <h2>Hello {name}</h2>
}

function Child() {
    return <GrandChild name={name} />
}

function ParentComponent() {
    return <Child name="anu" />
}
export default ParentComponent