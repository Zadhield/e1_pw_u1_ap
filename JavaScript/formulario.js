function guardar() {
    let canton = document.getElementById('id_canton').value;
    let provincia = document.getElementById('id_provincia').value;

    let pais = {
        canton: canton,
        provincia: provincia
    };

    document.getElementById('id_canton').value = '';
    document.getElementById('id_provincia').value = '';

    agregarFila(pais);
}

function agregarFila(obj) {
    let tabla = document.getElementById('tablebody');

    let fila = `
        <tr>
            <td>${obj.canton}</td>
            <td>${obj.provincia}</td>
        </tr>
    `;
    tabla.innerHTML += fila;
}
