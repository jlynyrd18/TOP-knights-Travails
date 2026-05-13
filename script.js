function knightMoves([x,y],[s,t]) {
    let move = [[2,1], [2,-1], [1,2], [1,-2], [-1,2], [-1,-2], [-2,1], [-2,-1]];
    let path = [];
    let found = false;

    //getting first move to add to queue
    for(let i = 0; i < 8; i++){
        let newXPosition = x + move[i][0];
        let newYPosition = y + move[i][1];
        path.push([newXPosition, newYPosition]);
    }

    //working outwards on next steps
    
}

knightMoves([3,3], [4,3])