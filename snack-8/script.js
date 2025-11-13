const students = [
  {
    id: 1,
    name: 'Marco Lanci',
    age: 32,
    class: '3C'
  },
  {
    id: 2,
    name: 'Mario Banfi',
    age: 34,
    class: '4A'
  },
  {
    id: 3,
    name: 'Luigi Banzi',
    age: 33,
    class: '5B'
  },
];

// Recupera la classe dello studente 'Marco Lanci'
// Risultato: '3C'

const temp = students.find(function({name}){
  if(name === "Marco Lanci")
  {
    return true;
  }
  return false;
});

let mlClass = temp.class;
console.log(mlClass);

/*
const marcoLanci = students.find(function({name})
{
  if(name === "Marco Lanci")
  {
    return true;
  }
  return false;
});

const mlClass = marcoLanci.class;

console.log(mlClass);
*/