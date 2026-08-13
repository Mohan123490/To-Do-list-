const struct={
    datas:[]
    
}


function Reducer(state=struct,action) {

    const item={
        id:Date.now(),
        task:action.data,
        check:false
    }
  switch(action.type){
    case 'add':
        return{...state,datas:[...state.datas,item]};
    case 'del':
       return {...state,datas: state.datas.filter((a) => a.id !== action.data)};
    case 'edit':
        return{...state, 
           datas:state.datas.map(a=>a.id===action.id?{...a,task:action.data}:a)}
    case 'check':
       
      return{...state, 
           datas:state.datas.map(a=>a.id===action.id?{...a,check:action.check}:a)}

    case "ckd":
        return{
            ...state,datas:state.datas.map(a=>action.id===a.id?{...a,check:true}:{...a,check:false})
        }

    default:
        return state;
   
  }
}

export default Reducer;