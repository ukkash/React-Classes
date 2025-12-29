const initiastate = { count: 0 }

function counterReducer(state = initiastate, action) {
    if (action.type === "increment") {
        return { count: state.count + 1 }
    }

    if (action.type === "decrement") {
        return { count: state.count - 1 }
    }
    return state;

}
export default counterReducer