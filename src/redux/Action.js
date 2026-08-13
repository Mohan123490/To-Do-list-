
export function setcheck(check,id){
    return{
        type:'check',
        id,
      check
    }
}



export function add(task){
    return{
        type:"add",
        data:task
    }
}
export function del(id){
    return{
        type:"del",
        data:id
    }
}
export function edit(a,input){
   
   

    return {
        type:"edit",
        id:a,
        data:input
    }

}

