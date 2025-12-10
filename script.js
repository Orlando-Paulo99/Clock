 function horario(){
            const hor= new Date()
            let newHora= hor.toLocaleTimeString()
            document.getElementById("horas").innerHTML = newHora
        }

        horario()
function data(){
    const dat=new Date()
    let newData= dat.toDateString("pt-BR")
    document.getElementById("data").innerHTML = newData
}
    data()
        setInterval(horario, 1000)