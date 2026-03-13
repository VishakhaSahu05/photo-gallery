export const TOGGLE_FAVORITE = 'TOGGLE_FAVORITE'
export const getInitialState  = () => {
    const stored = localStorage.getItem('favoriteIds')
    if(stored){
        return JSON.parse(stored);
    }
    return[]
} 

export const favoritesReducer = (state , action) => {
    if(action.type == TOGGLE_FAVORITE){
        const id = action.payload;
        let newState;
        if(state.includes(id)){
            newState = state.filter((favId)=> favId!==id);
        }else{
            newState = [...state , id];
        }
        localStorage.setItem("favoriteIds" , JSON.stringify(newState));
        return newState;
    }
    return state;
}