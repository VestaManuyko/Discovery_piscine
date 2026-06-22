const balloon = document.getElementById("balloon");

balloon.addEventListener("click", Inflate);
balloon.addEventListener("mouseleave", Deflate);

let size = 200;
let colourIndex = 0;
const colours = ["red", "green", "blue"];

function nextColour()
{
	colourIndex = (colourIndex + 1) % colours.length;
	balloon.style.backgroundColor = colours[colourIndex];
}

function prevColour()
{
	colourIndex = (colourIndex - 1 + colours.length) % colours.length;
	balloon.style.backgroundColor = colours[colourIndex];
}

function Inflate()
{
	if (size == 420)
	{
		size = 200;
		return ;
	}
	size += 10;
	balloon.style.width = size + "px";
	balloon.style.height = size + "px";
	nextColour();
}

function Deflate()
{
	if (size == 200)
		return ;
	size -= 5;
	balloon.style.width = size + "px";
	balloon.style.height = size + "px";
	prevColour();
}
