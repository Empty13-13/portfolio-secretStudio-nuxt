'use strict'

export default function(min:number, max:number) {
    let localMin = +min
    let localMax = +max
    localMax += 1
    localMin = Math.ceil(localMin);
    localMax = Math.floor(localMax);
    return Math.floor(Math.random() * (localMax - localMin) + localMin);
}