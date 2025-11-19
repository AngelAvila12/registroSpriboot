const inpNombre = document.getElementById("inpNombre");
const inpApellido = document.getElementById("inpApellido");
const btnEnviar = document.getElementById("btnEnviar");
const btnListar = document.getElementById("btnListar");
const bodyTablePersonas = document.getElementById("bodyTablePersonas");

btnEnviar.addEventListener("click", async () => {
  const objConstant = {};
  objConstant.nombre = inpNombre.value;
  objConstant.apellido = inpApellido.value;
  const respuesta = await fetch("http://localhost:8080/api/persona", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(objConstant),
  });
  console.log(respuesta);
});

btnListar.addEventListener("click", async () => {
  const respuesta = await fetch("http://localhost:8080/api/persona", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  console.log(respuesta);

  
  const respuestaJson = await respuesta.json();
  console.log(respuestaJson);

  const listaPersonas = respuestaJson.listPersons;
  console.log("========");
  console.log(listaPersonas);
  console.log("===========");
  let htmlTable = '';
  for (let i = 0; i < listaPersonas.length; i++) {
    const persona = listaPersonas[i];
    htmlTable += `
  <tr>
     <td>${i + 1}</td>
     <td>${persona.nombre}</td>
     <td>${persona.apellido}</td>


  </tr>
  `;
  }
  bodyTablePersonas.innerHTML = htmlTable;
});

/*
 for( const persona of listapersonas){
  console.log(`Nombre, ${persona.nombre} - Apellidos: ${persona.apellido}`)
}*/
