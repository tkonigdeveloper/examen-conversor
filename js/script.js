
document.getElementById("btn-buscar").addEventListener("click", conversor)

const resultado = document.getElementById("resultado")

let grafico = null

async function conversor() {
    const monto = document.getElementById("monto").value
    const moneda = document.getElementById("echange-selector").value
    try {
        if (monto === '') {
            alert("Ingresa un valor por favor")
        }
        else if (monto < 0) {
            alert("Ingresa un monto mayor a 0")
        }
        else if (moneda === 'select') {
            alert("Por favor selecciona una divisa")
        }
        else {
            const respuesta = await fetch(`https://mindicador.cl/api/${moneda}`);
            const datos = await respuesta.json();
            llenarGrafico(datos)
            const calculo = monto / datos.serie[0].valor
            const fixed = calculo.toFixed(2)
            return resultado.innerHTML = `<b>${fixed}</b>`
        }

    } catch (error) {
        console.error('Error:', error);
        alert(`Ocurrió un error ${error}`)
    }
}


function llenarGrafico(datos) {
    const fechas = []
    const valores = []
    datos.serie.slice(0,10).forEach(element => {
        fechas.push(element.fecha)
        valores.push(element.valor)
    })
    const ctx = document.getElementById("miGrafico")
    if(grafico !== null){
        grafico.destroy()
    }
    grafico = new Chart(ctx, {
        type: "line",
        data: {
            labels: fechas.reverse(),
            datasets: [{
                label: "Historial últimos 10 días",
                data: valores.reverse()
            }]
        }
    })
    

}