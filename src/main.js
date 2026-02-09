import "./style.css";

import imgBattleship from "./icon/preview-battleship.png";



function cardBuilder(arr) {
	const cpcontainer = document.querySelector(".card-project-container");

	const svgNS = "http://www.w3.org/2000/svg";

	arr.forEach((obj) => {
		/**
		 * cardDiv
		 *  img src alt
		 * 	divCont
		 *   titleRow
		 *     titolo+ link git+ link live
		 *   description
		 */
		//card div
		const cardDiv = document.createElement("div");
		cpcontainer.appendChild(cardDiv);
		cardDiv.classList.add("projectCard")
		//card container-img
		const containerImg = document.createElement("div")
		containerImg.classList.add("container-img")
		cardDiv.appendChild(containerImg)
		//card img
		const cardImg = document.createElement("img");
		containerImg.appendChild(cardImg);
		cardImg.setAttribute("src", `${obj.screenshot}`);
		cardImg.setAttribute("alt", `a screenshot of ${obj.name} project`);
		//divCont
		const divCont = document.createElement("div");
		divCont.classList.add("divCont")
		cardDiv.appendChild(divCont)
		//titlerow
		const titleRow = document.createElement("div");
		divCont.appendChild(titleRow);
		titleRow.classList.add("titleRow");
		//title
		const title = document.createElement("h2");
		titleRow.appendChild(title);
		title.textContent = `${obj.name}`;
		//linkgit a svg use
		const a = document.createElement("a");
		a.setAttribute("href", `${obj.githubLink}`);
		a.setAttribute("aria-label", "GitHub (open a new tab)");
		a.setAttribute("target", "_blank");
		a.setAttribute("rel", "noopener noreferrer");
		titleRow.appendChild(a);
		const svg = document.createElementNS(svgNS, "svg");
		svg.classList.add("small-icon");
		a.appendChild(svg);
		const use = document.createElementNS(svgNS, "use");
		use.setAttribute("href", "#icon-github");
		svg.appendChild(use)
		//linkgit a svg use
		const a2 = document.createElement("a");
		a2.setAttribute("href", `${obj.liveLink}`);
		a2.setAttribute("aria-label", `${obj.name} (open a new tab)`);
		a2.setAttribute("target", "_blank");
		a2.setAttribute("rel", "noopener noreferrer");
		titleRow.appendChild(a2);
		const svg2 = document.createElementNS(svgNS, "svg");
		svg2.classList.add("small-icon");
		a2.appendChild(svg2);
		const use2 = document.createElementNS(svgNS, "use");
		use2.setAttribute("href", "#icon-externalLink");
		svg2.appendChild(use2)
		//description
		const p = document.createElement("p");
		p.textContent = `${obj.description}`;
		divCont.appendChild(p)
	});
}

// funzione prendo obj e crea carte

const prjctCollection = [
	{
		name: "Battleship",
		description: "Battleship game builded with html, css, js, blood, sugar, sex, magic",
		screenshot: imgBattleship,
		liveLink: "http://piovascorampante.github.io/Project-Battleship",
		githubLink: "https://github.com/PiovascoRampante/Project-Battleship",
	},
	{
		name: "Battleship",
		description: "Battleship game builded with html, css, js, blood, sugar, sex, magic",
		screenshot: imgBattleship,
		liveLink: "http://piovascorampante.github.io/Project-Battleship",
		githubLink: "https://github.com/PiovascoRampante/Project-Battleship",
	},
	{
		name: "Battleship",
		description: "Battleship game builded with html, css, js, blood, sugar, sex, magic",
		screenshot: imgBattleship,
		liveLink: "http://piovascorampante.github.io/Project-Battleship",
		githubLink: "https://github.com/PiovascoRampante/Project-Battleship",
	},
];

cardBuilder(prjctCollection);
