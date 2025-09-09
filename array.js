
// push , pop, shift ,unshift,       includes

colors=["red","pink","green"]

console.log(colors);

console.log(colors[2])

colors.push("yellow")
console.log(colors);

colors.unshift("white")
console.log(colors);

colors.pop()
console.log(colors);

colors.shift()
console.log(colors);

y=colors.includes("red")
console.log(y);


// Slice , splice 

x=colors.slice(1,3)
console.log(x);

x=colors.splice(1,0,"orange")
console.log(colors);

x=colors.splice(1,0,"orange","black")
console.log(colors);

// of in 

for(i=0; i<colors.length; i++){
    console.log(colors[i])
    
}
console.log("end")

for(x of colors){
    console.log(x)
}
console.log("end of for of")

for(i in colors){
console.log(i);

}
console.log("end of for in")

for(i in colors){
    console.log(i,colors[i])
}

// indexOf

a=colors.indexOf("black")
console.log(a)


// calculate sum of Array Element

marks = [35,74,94,64,82,63]
total=0
for(i=0; i<marks.length; i++){
    total += marks[i]
}
console.log(total)

heighestMarks = 0

for(i=0; i<marks.length; i++){
    if(heighestMarks<marks[i]){
        heighestMarks = marks[i]
    }
}
console.log(heighestMarks)

