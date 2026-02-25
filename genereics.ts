function wrapInArray<T>(item: T): T[]{
    return[item]
}

wrapInArray("masala")
wrapInArray(24)
wrapInArray({flavor: "masala"})

