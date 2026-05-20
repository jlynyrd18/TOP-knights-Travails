function knightMoves([x,y],[s,t]) {
    let move = [[2,1], [2,-1], [1,2], [1,-2], [-1,2], [-1,-2], [-2,1], [-2,-1]];
    let queue = [];
    let visited = new Set([]);
    let parentMap = [];
    let found = false;
    let start = [x,y];

    //getting first move to add to queue
    visited.add(x + "," + y);
    for(let i = 0; i < 8; i++){
        let newX = x + move[i][0];
        let newY = y + move[i][1];
        if(newX >= 0 && newX <= 7 && newY >= 0 && newY <=7) {
            if(visited.has(newX + "," + newY) === false) {
                queue.push([newX, newY]);
                visited.add(newX + ',' + newY);
                parentMap.push([[newX, newY],[x,y]]);
                
            }
        }
    }

    //working outwards on next steps
    while(found === false) {
        let explore = queue.shift();
        let newX;
        let newY;
        
        if(explore[0] === s && explore[1] === t) {
                    let path = [];
                    let current = explore;
                    let parentNode;
                    found = true;
                    
                    while(current[0] !== start[0] || current[1] !== start[1]) {
                        path.push(current);
                        parentNode = parentMap.find((entry) => {
                        return current[0] === entry[0][0] && current[1] === entry[0][1];
                    });
                        current = parentNode[1];
                    }
                    path.push(current);
                    
                    console.log(path.reverse());
                    return;
                    
                }

        for(let i = 0; i <= 7; i++) {
            newX = explore[0] + move[i][0];
            newY = explore[1] + move[i][1];
            
            if(newX >= 0 && newX <= 7 && newY >= 0 && newY <=7) {
                if(visited.has(newX + "," + newY) === false) {
                    queue.push([newX, newY]);
                    visited.add(newX + ',' + newY);
                    parentMap.push([[newX, newY],explore]);
                }
                
                
            }
        }
    }
}

knightMoves([3,3], [4,3]);