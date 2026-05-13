function knightMoves([x,y],[s,t]) {
    let move = [[2,1], [2,-1], [1,2], [1,-2], [-1,2], [-1,-2], [-2,1], [-2,-1]];
    let queue = [];
    let visited = new Set([]);
    let path = [];
    let found = false;

    //getting first move to add to queue
    for(let i = 0; i < 8; i++){
        let newX = x + move[i][0];
        let newY = y + move[i][1];
        if(newX >= 0 && newX <= 7 && newY >= 0 && newY <=7) {
            if(visited.has("newX,newY")) {
                return;
            }else {
                queue.push([newX, newY]);
                
            }
        }
    }
    console.log(queue);

    //working outwards on next steps
let i = 0;
    while(found === false) {
        let explore = queue.shift();
        let newX = explore[0] + move[i][0];
        let newY = explore[1] + move[i][1];
        if(newX === s && newY === t) {
            found = true;
        }
        if(newX >= 0 && newX <= 7 && newY >= 0 && newY <=7) {
            queue.push([newX, newY]);
        }
        i++;
    }
}

knightMoves([3,3], [4,3]);