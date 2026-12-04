import { getStockData } from "./fakeStockApi.js";
const priceOfStock = document.getElementById("price-of-stock")
const time = document.getElementById("time")
const nameOfStock = document.getElementById("name-of-stock")
const symbolOfStock = document.getElementById("symbol-of-stock")

let updatedPrice = null
// const stockData = getStockData()
nameOfStock.textContent += getStockData().name
symbolOfStock.textContent += getStockData().sym

function renderTime() {
    time.textContent = `Time: ${getStockData().time}`
}

function renderPrice() {
    // const { name, sym, price, time } = stockData 
    // console.log(name)
    const previousPrice = updatedPrice
    updatedPrice = getStockData().price
    priceOfStock.textContent = `Price: ${updatedPrice}`
    const priceDirection = updatedPrice > previousPrice ? "green.png" 
        : updatedPrice < previousPrice ? "red.png" 
        : "grey.png"
    priceIconElement.src = `Image/${priceDirection}`
    priceOfStock.appendChild(priceIconElement)
}
const priceIconElement = document.createElement("img")
priceIconElement.alt = "Price direction icon"
priceIconElement.style.width = "15px"
priceIconElement.style.marginLeft = "10px"


// SETTING UP IMAGE ELEMENT
// const image = document.createElement("img")
// image.src = "Image/arrow-down-filled-triangle-svgrepo-com.svg"
// document.body.appendChild(image)

setInterval(renderPrice, 1500)
setInterval(renderTime, 1000)

// let timeInterval = setInterval(function, 1500)