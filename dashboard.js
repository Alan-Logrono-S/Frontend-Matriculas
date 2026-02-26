const URL_API = "http://localhost:4000/api";

let globalUsuarios = [], globalVehiculos = [], globalReservas = [];

document.addEventListener('DOMContentLoaded', async ()=>{
    usuario= JSON.parse(localStorage.getItem('usuario'));
    if(!usuario) return window.location.href = 'index.html'

    document.getElementById('bienvenido-user').textContent = `Bienvenido ${usuario.nombre} ${usuario.apellido}`;
    await obtenerTodo();
});

async function obtenerTodo() {
    await listarUsuarios();
    await listarVehiculos();
    await listarReservas();    
}

//====== USUARIOS ======

async function listarUsuarios() {
    globalUsuarios = await(await fetch (`${URL_API}/clientes`)).json();
    document.getElementById('tabla-clientes').innerHTML = globalUsuarios.map(cli =>`
        <tr>
            <td>${cli.cedula}</td>
            <td>${cli.nombre}</td>
            <td>${cli.apellido}</td>
            <td>${cli.ciudad}</td>
            <td>${cli.email}</td>
            <td>${cli.direccion}</td>
            <td>${cli.telefono}</td>
            <td>${cli.fecha_nacimiento ? cli.fecha_nacimiento.split('T') [0] : 'S/F'}</td>

            <td>
                <button class="btn-edit" onClick="editarClientes('${cli._id}')">Editar</button>
                <button class="btn-delete" onClick="eliminar('clientes','${cli._id}')">Eliminar</button>
            </td>
        </tr>`
    ).join('');

    document.getElementById('re-cliente').innerHTML = '<option onclick="">Seleccione Cliente</option>'+ 
    globalUsuarios.map(c => `<option value="${c._id}">${c.nombre} ${c.apellido}</option>`).join('');
};

document.getElementById('form-clientes').addEventListener('submit', async (e)=>{
    e.preventDefault();

    const id = document.getElementById('cli._id').value;
    const body = {
        cedula : document.getElementById('cli-cedula').value,
        nombre : document.getElementById('cli-nombre').value,
        apellido : document.getElementById('cli-apellido').value,
        ciudad : document.getElementById('cli-ciudad').value,
        email : document.getElementById('cli-email').value,
        direccion : document.getElementById('cli-direccion').value,
        telefono : document.getElementById('cli-telefono').value,
        fecha_nacimiento : document.getElementById('cli-fecha').value
    }

    await fetch(`${URL_API}/clientes${id ? '/'+id : ''}`,{
        method: id ? 'PUT' : 'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(body)
    });

    e.target.reset();
    document.getElementById('cli._id').value = '';
    await obtenerTodo();

});

function editarClientes(id) {
    const c = globalUsuarios.find(x => x._id === id);
    if(!c) return;
    document.getElementById('cli._id').value = c._id;
    document.getElementById('cli-cedula').value = c.cedula;
    document.getElementById('cli-nombre').value = c.nombre;
    document.getElementById('cli-apellido').value = c.apellido;
    document.getElementById('cli-ciudad').value = c.ciudad;
    document.getElementById('cli-email').value = c.email;
    document.getElementById('cli-direccion').value = c.direccion;
    document.getElementById('cli-telefono').value = c.telefono;
    document.getElementById('cli-fecha').value = c.fecha_nacimiento ? c.fecha_nacimiento.split('T') [0] : '';

    window.scrollTo(0,0);
};

//====== VEHICULOS======


async function listarVehiculos() {
    globalVehiculos = await(await fetch (`${URL_API}/vehiculos`)).json();
    document.getElementById('tabla-vehiculos').innerHTML = globalVehiculos.map(ve =>
        
        `
        <tr>
            <td>${ve.marca}</td>
            <td>${ve.modelo}</td>
            <td>${ve.anio_fabricacion}</td>
            <td>${ve.placa}</td>
            <td>${ve.color}</td>
            <td>${ve.tipo_vehiculo}</td>
            <td>${ve.kilometraje}</td>
            <td>${ve.descripcion}</td>

            <td>
                <button class="btn-edit" onClick="editarVehiculos('${ve._id}')">Editar</button>
                <button class="btn-delete" onClick="eliminar('vehiculos','${ve._id}')">Eliminar</button>
            </td>
        </tr>`
    ).join('');

    document.getElementById('re-vehiculo').innerHTML = '<option onclick="">Seleccione Vehiculo</option>'+ 
    globalVehiculos.map(v => `<option value="${v._id}">${v.marca} ${v.modelo}</option>`).join('');
};

document.getElementById('form-vehiculos').addEventListener('submit', async (e)=>{
    e.preventDefault();

    const id = document.getElementById('ve._id').value;
    const body = {
        marca : document.getElementById('ve-marca').value,
        modelo : document.getElementById('ve-modelo').value,
        anio_fabricacion : document.getElementById('ve-fabricacion').value,
        placa : document.getElementById('ve-placa').value,
        color : document.getElementById('ve-color').value,
        tipo_vehiculo : document.getElementById('ve-tipo').value,
        kilometraje : document.getElementById('ve-kilometraje').value,
        descripcion : document.getElementById('ve-descripcion').value
    }

    await fetch(`${URL_API}/vehiculos${id ? '/'+id : ''}`,{
        method: id ? 'PUT' : 'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(body)
    });

    e.target.reset();
    document.getElementById('ve._id').value = '';
    await obtenerTodo();

});

function editarVehiculos(id) {
    const v = globalVehiculos.find(x => x._id === id);
    if(!v) return;
    document.getElementById('ve._id').value = v._id;
    document.getElementById('ve-marca').value = v.marca;
    document.getElementById('ve-modelo').value = v.modelo;
    document.getElementById('ve-fabricacion').value = v.anio_fabricacion;
    document.getElementById('ve-placa').value = v.placa;
    document.getElementById('ve-color').value = v.color;
    document.getElementById('ve-tipo').value = v.tipo_vehiculo;
    document.getElementById('ve-kilometraje').value = v.kilometraje;
    document.getElementById('ve-descripcion').value = v.descripcion;

    window.scrollTo(0,0);
};

//====== RESERVAS ======


async function listarReservas() {
    globalReservas = await(await fetch (`${URL_API}/reservas`)).json();
    document.getElementById('tabla-reservas').innerHTML = globalReservas.map(re =>{
        
        //ESTO //ESTO
        const cli = typeof re.id_cliente === 'object' ? re.id_cliente : globalUsuarios.find(cli=> cli._id === re.id_cliente);

        const ve  = typeof re.id_vehiculo === 'object' ? re.id_vehiculo : globalVehiculos.find(ve=> ve._id === re.id_vehiculo);
        
        return `
        <tr>
            <td>${re.codigo}</td>
            <td>${re.descripcion}</td>
            <td>${cli ? cli.nombre + ' ' + cli.apellido : 'No encontrado'}</td>
            <td>${ve ? ve.modelo + ' ' + ve.marca : 'No encontrado'}</td>
          
            <td>
                <button class="btn-edit" onClick="editarReservas('${re._id}')">Editar</button>
                <button class="btn-delete" onClick="eliminar('reservas','${re._id}')">Eliminar</button>
            </td>
        </tr>`
    }).join('');
};

document.getElementById('form-reservas').addEventListener('submit', async (e)=>{
    e.preventDefault();

    const id = document.getElementById('re._id').value;
    const body = {
        codigo : document.getElementById('re-codigo').value,
        descripcion : document.getElementById('re-descripcion').value,
        id_cliente : document.getElementById('re-cliente').value,
        id_vehiculo : document.getElementById('re-vehiculo').value
    }

    //ESTO
    if(!body.id_cliente || !body.id_vehiculo) return alert('Selecciones Cliente y Vehiculo')

    await fetch(`${URL_API}/reservas${id ? '/'+id : ''}`,{
        method: id ? 'PUT' : 'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(body)
    });

    e.target.reset();
    document.getElementById('re._id').value = '';
    await obtenerTodo();

});

function editarReservas(id) {
    const r = globalReservas.find(x => x._id === id);
//ESTO
    if(!r) return;
    
    document.getElementById('re._id').value = r._id;
    document.getElementById('re-codigo').value = r.codigo;
    document.getElementById('re-cliente').value = r.id_cliente;
    document.getElementById('re-vehiculo').value = r.id_vehiculo;
   
    window.scrollTo(0,0);
};

//==== ACCIONES ====


async function eliminar(entidad, id) {
    if(confirm('¿Eliminar Registro?')){
    await fetch(`${URL_API}/${entidad}/${id}`,{
        method:'DELETE'
    });

    await obtenerTodo();}
}

function seleccionar(id){
    document.querySelectorAll('.modulo').forEach(m=> m.style.display = 'none');
    document.getElementById(`sec-${id}`).style.display = 'block';
};

function logout(){
    localStorage.clear();
    window.location.href = 'index.html';
}