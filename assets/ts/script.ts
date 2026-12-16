let myName: string = 'Pippo'; // tipo esplicito (con o senza valore iniziale)
console.log(myName);

let userName; // tipo non esplicitato, quindi any
userName = 'Paperino';
console.log(userName);
userName = 15;
console.log(userName);

let userEmail = 'pippo@pippo.com'; // inferenza di tipo: con il valore assegnato la variabile diventa del tipo del valore
console.log(userEmail);
userEmail = 12; // ERRORE (in sviluppo, non in produzione): il tipo number non è assegnabile al tipo string. Se non corretto, tsc compila comunque un JS valido
console.log(userEmail);

const nowDate = '16/12/2026'; // Con le costanti è inutile l'annotazione di tipo perché la costante deve essere subito definita, di conseguenza si sfrutta la type inference di TS
console.log(nowDate);

const title = document.querySelector('#title');
const PAGE_TITLE = 'Introduzione a TypeScript';
title!.textContent = PAGE_TITLE;

// Custom type (keyword: type)
type MySearch = string | number;
let userSearch: MySearch = 'Zio Paperone';
console.log(userSearch);
userSearch = 22;
console.log(userSearch);

type MyDate = Date | string;
let userDate: MyDate = new Date();
console.log(userDate);
userDate = '16/12/2026';
console.log(userDate);

// Custom type literal: molto usato in React, ad esempio per controllare lo stato di una request
type RequestState = 'idle' | 'loading' | 'error';
let fetchState: RequestState = 'loading';
console.log(fetchState);
fetchState = 'compiled'; // ERRORE (in sviluppo, non in produzione): il tipo "compiled" non è assegnabile al tipo RequestState. Se non corretto, tsc compila comunque un JS valido);
console.log(fetchState);

// ARRAY
const numberArray: number[] = [];
numberArray.push(1, 2, 3, 4, 5);
console.log(numberArray);
numberArray.push('Pippo');
console.log(numberArray);

// Tipo misto: union type che "spegne" i controlli
const mixedArray: (string | number | boolean)[] = [];
mixedArray.push('Pippo', 'Pluto', 12, 'Paperino', false);
console.log(mixedArray);
mixedArray.push([1, 2, 3]); // Il tipo dovrebbe essere any[]

// TUPLA: array con lunghezza e tipo fissati per ogni posizione
const myTuple: [string, number, boolean] = ['Mario', 12, true];
myTuple.push(24); // Possibile, ma mai utilizzata: la tupla serve per vincolare un array a quantità e tipo di valori
myTuple[1] = 'Nicola'; // ERRORE: in quella posizione DEVE andarci un number

// OGGETTI
const newUser = {
	userName: 'Mario',
	userEmail: 'mario@rossi.com',
	userAge: 25,
	registered: false,
};

const firstObject = document.querySelector('#firstObject');
firstObject!.textContent = `Nome: ${newUser.userName}, email: ${newUser.userEmail}`;

// INTERFACCE: struttura di un oggetto: proprietà, tipi ed eventuali optional. Sparisce nella compilazione
interface Book {
	id: number;
	title: string;
	year?: number;
	read: boolean;
}

const myBooks: Book[] = [
	{
		id: 1,
		title: 'Il nome della rosa',
		read: true,
	},
	{
		id: 2,
		title: 'Oceano Mare',
		year: 1997,
		read: true,
	},
	{
		id: 3,
		title: 'Francesco',
		year: 2026,
		read: false,
	},
];

const myLibrary = document.querySelector('#myLibrary');
for (let i = 0; i < myBooks.length; i++) {
	const newLi = document.createElement('li');
	let bookString = `${myBooks[i]?.title}`;
	switch (true) {
		case myBooks[i]?.year && myBooks[i]?.read === true:
			bookString += `, anno: ${myBooks[i]?.year}, da leggere`;
			break;

		case myBooks[i]?.year && myBooks[i]?.read === false:
			bookString += `, anno: ${myBooks[i]?.year}, letto`;
			break;

		case myBooks[i]?.read === true:
			bookString += ', letto';
			break;

		case myBooks[i]?.read === false:
			bookString += ', da leggere';
			break;
	}
    newLi.textContent = bookString;
    myLibrary!.appendChild(newLi);
}
