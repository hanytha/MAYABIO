const DatosSolicitudes = [
    {
        sca: 'SCA-00689',
        folio: 'PC/003/2025',
        solicitante: 'CARLOS ALBERTO SALAZAR LEVIA',
        tipo: 'Renovación',
        registro: '24/11/2025 00:00:00',
        finalizacion: '01/12/2025 00:00:00',
    },
    {
        sca: 'SCA-00688',
        folio: 'AG/103/2025',
        solicitante: 'ENRIQUE GUTIERREZ XOSPA',
        tipo: 'Renovación',
        registro: '24/11/2025 00:00:00',
        finalizacion: '01/12/2025 00:00:00',
    },
    {
        sca: 'SCA-00687',
        folio: 'PC/043/2025',
        solicitante: 'PAULINO MENDOZA CRUZ',
        tipo: 'Renovación',
        registro: '24/11/2025 00:00:00',
        finalizacion: '01/12/2025 00:00:00',
    },
    {
        sca: 'SCA-00686',
        folio: 'PC/068/2025',
        solicitante: 'SAMUEL GARCIA TORRES',
        tipo: 'Renovación',
        registro: '24/11/2025 00:00:00',
        finalizacion: '01/12/2025 00:00:00',
    }
];

const EstadoApp = {
    seccionActual: 'dashboard',
    configuracion: {
        notificaciones: true,
        modoOscuro: false,
        idioma: 'es-MX',
        zonaHoraria: 'America/Mexico_City'
    }
};


document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Dashboard MAYA.BIO inicializando...');
        
    actualizarFecha();
        
    configurarNavegacion();
        
    configurarEventosGlobales();
    
    cargarSeccion('dashboard');
    
    console.log('✅ Dashboard listo para usar');
});

function actualizarFecha() {
    const hoy = new Date();
    const opciones = { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric' 
    };
    const fechaFormateada = hoy.toLocaleDateString('es-MX', opciones);
    
    const elementoFecha = document.getElementById('fecha-actual');
    if (elementoFecha) {
        elementoFecha.textContent = fechaFormateada;
    }
}


function configurarNavegacion() {
    const enlaces = document.querySelectorAll('.enlace-navegacion');
    
    enlaces.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            
            const seccion = this.getAttribute('data-seccion');
            
            if (seccion !== EstadoApp.seccionActual) {
                // Act estado
                EstadoApp.seccionActual = seccion;
                                
                actualizarNavegacionActiva(seccion);
                                
                actualizarTituloPagina(seccion);
                                
                cargarSeccion(seccion);
                                
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
}

function actualizarNavegacionActiva(seccion) {
    const enlaces = document.querySelectorAll('.enlace-navegacion');
    
    enlaces.forEach(enlace => {
        enlace.classList.remove('activo');
        if (enlace.getAttribute('data-seccion') === seccion) {
            enlace.classList.add('activo');
        }
    });
}

function actualizarTituloPagina(seccion) {
    const titulo = document.querySelector('.titulo-pagina');
    const titulos = {
        'dashboard': 'Sistema de <span>Certificación Agroecológica</span>',
        'solicitudes': 'Lista de <span>Solicitudes</span>',
        'clientes': 'Directorio de <span>Clientes</span>',
        'catalogo-servicios': 'Catálogo de <span>Servicios</span>',
        'documentacion': 'Gestión <span>Documental</span>',
        'usuarios': 'Gestión de <span>Usuarios</span>'
    };
    
    if (titulo && titulos[seccion]) {
        titulo.innerHTML = titulos[seccion];
    }
}


function cargarSeccion(seccion) {
    const contenedor = document.getElementById('contenedor-secciones');
    
    if (!contenedor) {
        console.error('❌ No se encontró el contenedor de secciones');
        return;
    }
        
    contenedor.innerHTML = `
        <div class="estado-carga">
            <div class="cargando"></div>
        </div>
    `;
    
    setTimeout(() => {
        const contenido = generarContenidoSeccion(seccion);
        contenedor.innerHTML = contenido;
            
        configurarEventosSeccion(seccion);
            
        const seccionElement = contenedor.firstElementChild;
        if (seccionElement) {
            seccionElement.classList.add('seccion-activa');
        }
    }, 300);
}

function generarContenidoSeccion(seccion) {
    switch(seccion) {
        case 'dashboard':
            return generarDashboard();
        case 'solicitudes':
            return generarSolicitudes();
        case 'clientes':
            return generarClientes();
        case 'catalogo-servicios':
            return generarCatalogoServicios();
        case 'documentacion':
            return generarDocumentacion();
        case 'usuarios':
            return generarUsuarios();
        default:
            return generarDashboard();
    }
}

function generarDashboard() {
    return `
        <section id="dashboard" class="seccion-activa">            
            <div class="grid-estadisticas">
                <div class="tarjeta-estadistica">
                    <div class="encabezado-estadistica">
                        <div class="icono-estadistica">
                            <i class="fas fa-file-signature"></i>
                        </div>
                        <div class="tendencia-estadistica">
                            <i class="fas fa-arrow-up"></i> 18%
                        </div>
                    </div>
                    <div class="contenido-estadistica">
                        <div class="titulo-estadistica">Total de Productores</div>
                        <div class="valor-estadistica">156</div>                        
                        <a href="#" class="enlace-estadistica" data-seccion="solicitudes">
                            Mas informacion <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
                
                <div class="tarjeta-estadistica">
                    <div class="encabezado-estadistica">
                        <div class="icono-estadistica">
                            <i class="fas fa-user-check"></i>
                        </div>
                        <div class="tendencia-estadistica">
                            <i class="fas fa-arrow-up"></i> 12%
                        </div>
                    </div>
                    <div class="contenido-estadistica">
                        <div class="titulo-estadistica">Total de procesadores</div>
                        <div class="valor-estadistica">342</div>                        
                        <a href="#" class="enlace-estadistica" data-seccion="clientes">
                            Mas informacion <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
                
                <div class="tarjeta-estadistica">
                    <div class="encabezado-estadistica">
                        <div class="icono-estadistica">
                            <i class="fas fa-certificate"></i>
                        </div>
                        <div class="tendencia-estadistica">
                            <i class="fas fa-arrow-up"></i> 24%
                        </div>
                    </div>
                    <div class="contenido-estadistica">
                        <div class="titulo-estadistica">Total de comercializadores</div>
                        <div class="valor-estadistica">289</div>
                        
                        <a href="#" class="enlace-estadistica" data-seccion="catalogo-servicios">
                            Mas informacion <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
                
                <div class="tarjeta-estadistica">
                    <div class="encabezado-estadistica">
                        <div class="icono-estadistica">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="tendencia-estadistica baja">
                            <i class="fas fa-arrow-down"></i> 5%
                        </div>
                    </div>
                    <div class="contenido-estadistica">
                        <div class="titulo-estadistica">Total de Solicitudes</div>
                        <div class="valor-estadistica">47</div>                        
                        <a href="#" class="enlace-estadistica" data-seccion="documentacion">
                            Ver Documentos <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
                        
            <div class="tarjeta-contenido">
                <div class="encabezado-seccion">
                    <div>
                        <h2 class="titulo-seccion">Solicitudes Recientes</h2>
                        <p class="subtitulo-seccion">Últimas solicitudes registradas en el sistema</p>
                    </div>
                    <div class="buscador-maya">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Buscar solicitudes...">
                    </div>
                </div>
                <div class="contenedor-tabla">
                    <table class="tabla-maya">
                        <thead>
                            <tr>
                                <th>Folio</th>
                                <th>Cliente</th>
                                <th>Servicio</th>
                                <th>Fecha Registro</th>
                                <th>Estatus</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>SOL-2025-00158</td>
                                <td>AGRÍCOLA ORGÁNICA S.A. DE C.V.</td>
                                <td>Certificación Productor</td>
                                <td>25/11/2025</td>
                                <td><span class="badge-estado proceso"><i class="fas fa-circle"></i> En Proceso</span></td>
                                <td>
                                    <div class="botones-accion">
                                        <button class="btn-maya ver" title="Ver detalles"><i class="fas fa-eye"></i></button>
                                        <button class="btn-maya editar" title="Editar"><i class="fas fa-edit"></i></button>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>SOL-2025-00157</td>
                                <td>JOSÉ LUIS MARTÍNEZ HERNÁNDEZ</td>
                                <td>Renovación Certificación</td>
                                <td>24/11/2025</td>
                                <td><span class="badge-estado aprobado"><i class="fas fa-circle"></i> Aprobada</span></td>
                                <td>
                                    <div class="botones-accion">
                                        <button class="btn-maya ver" title="Ver detalles"><i class="fas fa-eye"></i></button>
                                        <button class="btn-maya descargar" title="Descargar"><i class="fas fa-download"></i></button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    `;
}

function generarSolicitudes() {
    return `
        <section id="solicitudes" class="seccion-activa">
            <div class="tarjeta-contenido">
                <div class="encabezado-seccion">
                    <div>
                        <h2 class="titulo-seccion">Lista de Solicitudes</h2>
                        <p class="subtitulo-seccion">Gestión de solicitudes de certificación</p>
                    </div>
                    <button class="btn-maya-primario" id="btn-nueva-solicitud">
                        <i class="fas fa-plus"></i> Nueva Solicitud
                    </button>
                </div>
                                
                <div class="controles-registros">
                    <div class="selector-registros">
                        <span style="font-size: 14px; color: var(--maya-gray);">Mostrar</span>
                        <select class="control-formulario" style="width: 80px; padding: 8px 12px; font-size: 14px;">
                            <option>10</option>
                            <option>25</option>
                            <option>50</option>
                            <option>100</option>
                        </select>
                        <span style="font-size: 14px; color: var(--maya-gray);">registros</span>
                    </div>
                    
                    <div class="buscador-maya">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Buscar">
                    </div>
                </div>
                                
                <div class="contenedor-tabla">
                    <table class="tabla-maya">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Folio</th>
                                <th>Solicitante</th>
                                <th>Tipo</th>
                                <th>Registro</th>
                                <th>Finalización</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody id="tabla-solicitudes">
                            ${DatosSolicitudes.map((solicitud, index) => `
                                <tr>
                                    <td>${solicitud.sca}</td>
                                    <td>${solicitud.folio}</td>
                                    <td>${solicitud.solicitante}</td>
                                    <td>${solicitud.tipo}</td>
                                    <td>${solicitud.registro}</td>
                                    <td>${solicitud.finalizacion}</td>
                                    <td>
                                        <div class="botones-accion">
                                            <button class="btn-maya ver" title="Ver detalles">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                            <button class="btn-maya editar" title="Editar">
                                                <i class="fas fa-edit"></i>
                                            </button>
                                            <button class="btn-maya descargar" title="Descargar">
                                                <i class="fas fa-download"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    `;
}

function generarClientes() {
    return `
        <section id="clientes" class="seccion-activa">
            <div class="tarjeta-contenido">
                <div class="encabezado-seccion">
                    <div>
                        <h2 class="titulo-seccion">Directorio de Clientes</h2>
                        <p class="subtitulo-seccion">Clientes registrados en el sistema de certificación</p>
                    </div>
                    <button class="btn-maya-primario" id="btn-nuevo-cliente">
                        <i class="fas fa-user-plus"></i> Nuevo Cliente
                    </button>
                </div>
                
                <div class="buscador-maya" style="margin-bottom: 20px;">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Buscar por razón social, RFC o contacto...">
                </div>
                
                <div class="contenedor-tabla">
                    <table class="tabla-maya">
                        <thead>
                            <tr>
                                <th>ID Cliente</th>
                                <th>Razón Social</th>
                                <th>RFC</th>
                                <th>Contacto</th>
                                <th>Teléfono</th>
                                <th>Certificaciones Activas</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>CL-001</td>
                                <td>AGRÍCOLA ORGÁNICA S.A. DE C.V.</td>
                                <td>AOO250125ABC</td>
                                <td>Juan Pérez López</td>
                                <td>55 1234 5678</td>
                                <td>3</td>
                                <td>
                                    <div class="botones-accion">
                                        <button class="btn-maya ver" title="Ver perfil"><i class="fas fa-eye"></i></button>
                                        <button class="btn-maya editar" title="Editar"><i class="fas fa-edit"></i></button>
                                        <button class="btn-maya descargar" title="Historial"><i class="fas fa-history"></i></button>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>CL-002</td>
                                <td>JOSÉ LUIS MARTÍNEZ HERNÁNDEZ</td>
                                <td>MEHJ720101ABC</td>
                                <td>José Luis Martínez</td>
                                <td>55 8765 4321</td>
                                <td>1</td>
                                <td>
                                    <div class="botones-accion">
                                        <button class="btn-maya ver" title="Ver perfil"><i class="fas fa-eye"></i></button>
                                        <button class="btn-maya editar" title="Editar"><i class="fas fa-edit"></i></button>
                                        <button class="btn-maya descargar" title="Historial"><i class="fas fa-history"></i></button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
                        
            <div id="formulario-cliente-contenedor" class="oculto">
                ${generarFormularioCliente()}
            </div>
        </section>
    `;
}

function generarFormularioCliente() {
    return `
        <div class="formulario-cliente">
            <h2 class="titulo-formulario">Datos Generales del Solicitante</h2>
            <form id="formulario-cliente">
                <div class="fila-formulario">
                    <div class="grupo-formulario">
                        <label for="regimen-fiscal">Régimen Fiscal</label>
                        <select id="regimen-fiscal" class="control-formulario" required>
                            <option value="">Seleccionar...</option>
                            <option value="FISICA">FÍSICA</option>
                            <option value="MORAL">MORAL</option>
                        </select>
                    </div>
                    <div class="grupo-formulario">
                        <label for="razon-social">Nombre y/o Razón Social</label>
                        <input type="text" id="razon-social" class="control-formulario" placeholder="Ingrese nombre o razón social" required>
                    </div>
                </div>
                
                <div class="fila-formulario">
                    <div class="grupo-formulario ancho-completo">
                        <label for="curp">CURP</label>
                        <input type="text" id="curp" class="control-formulario" placeholder="Ingrese CURP" required>
                    </div>
                </div>
                
                <div class="fila-formulario">
                    <div class="grupo-formulario">
                        <label for="calle-numero">Calle y Número</label>
                        <input type="text" id="calle-numero" class="control-formulario" placeholder="Ingrese calle y número" required>
                    </div>
                    <div class="grupo-formulario">
                        <label for="colonia">Pueblo y/o Colonia</label>
                        <input type="text" id="colonia" class="control-formulario" placeholder="Ingrese pueblo o colonia" required>
                    </div>
                </div>
                
                <div class="fila-formulario">
                    <div class="grupo-formulario">
                        <label for="alcaldia">Alcaldía</label>
                        <select id="alcaldia" class="control-formulario" required>
                            <option value="">Seleccione...</option>
                            <option value="alvaro-obregon">Oaxaca</option>                            
                        </select>
                    </div>
                    <div class="grupo-formulario">
                        <label for="codigo-postal">C.P.</label>
                        <input type="text" id="codigo-postal" class="control-formulario" placeholder="Código Postal" required>
                    </div>
                    <div class="grupo-formulario">
                        <label for="telefono-fijo">Teléfono fijo</label>
                        <input type="tel" id="telefono-fijo" class="control-formulario" placeholder="Teléfono fijo">
                    </div>
                </div>
                
                <div class="fila-formulario">
                    <div class="grupo-formulario">
                        <label for="telefono-movil">Teléfono móvil</label>
                        <input type="tel" id="telefono-movil" class="control-formulario" placeholder="Teléfono móvil" required>
                    </div>
                    <div class="grupo-formulario">
                        <label for="email">Correo electrónico</label>
                        <input type="email" id="email" class="control-formulario" placeholder="Correo electrónico" required>
                    </div>
                </div>
                
                <div class="contenedor-botones">
                    <button type="submit" class="btn-maya-primario">
                        <i class="fas fa-save"></i> Guardar
                    </button>
                    <button type="button" class="btn-maya-secundario" id="btn-regresar-clientes">
                        <i class="fas fa-arrow-left"></i> Regresar
                    </button>
                </div>
            </form>
        </div>
    `;
}
function generarCatalogoServicios() {
    return `
        <section id="catalogo-servicios" class="seccion-activa">
            <div class="tarjeta-contenido">
                <div class="encabezado-seccion">
                    <div>
                        <h2 class="titulo-seccion">Catálogo de Servicios de Certificación</h2>
                        <p class="subtitulo-seccion">Servicios de certificación agroecológica disponibles</p>
                    </div>
                    <button class="btn-maya-primario" id="btn-agregar-servicio">
                        <i class="fas fa-plus-circle"></i> Agregar Servicio
                    </button>
                </div>
                                
                <div class="grid-catalogo-servicios">
                    <div class="tarjeta-servicio-catalogo">
                        <div class="encabezado-tarjeta-servicio">
                            <div class="icono-tarjeta-servicio">
                                <i class="fas fa-seedling"></i>
                            </div>
                        </div>
                        <div class="contenido-tarjeta-servicio">
                            <div class="titulo-tarjeta-servicio">Certificación de Productor</div>
                            <div class="valor-tarjeta-servicio">$8,500 MXN</div>
                            <div class="descripcion-tarjeta-servicio">Certificación para productores agroecológicos</div>
                            <a href="#" class="enlace-tarjeta-servicio">
                                Ver Detalles <i class="fas fa-info-circle"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div class="tarjeta-servicio-catalogo">
                        <div class="encabezado-tarjeta-servicio">
                            <div class="icono-tarjeta-servicio">
                                <i class="fas fa-industry"></i>
                            </div>
                        </div>
                        <div class="contenido-tarjeta-servicio">
                            <div class="titulo-tarjeta-servicio">Certificación de Procesador</div>
                            <div class="valor-tarjeta-servicio">$12,500 MXN</div>
                            <div class="descripcion-tarjeta-servicio">Certificación para empresas procesadoras</div>
                            <a href="#" class="enlace-tarjeta-servicio">
                                Ver Detalles <i class="fas fa-info-circle"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div class="tarjeta-servicio-catalogo">
                        <div class="encabezado-tarjeta-servicio">
                            <div class="icono-tarjeta-servicio">
                                <i class="fas fa-store"></i>
                            </div>
                        </div>
                        <div class="contenido-tarjeta-servicio">
                            <div class="titulo-tarjeta-servicio">Certificación de Comercializador</div>
                            <div class="valor-tarjeta-servicio">$9,800 MXN</div>
                            <div class="descripcion-tarjeta-servicio">Certificación para distribuidores</div>
                            <a href="#" class="enlace-tarjeta-servicio">
                                Ver Detalles <i class="fas fa-info-circle"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div class="tarjeta-servicio-catalogo">
                        <div class="encabezado-tarjeta-servicio">
                            <div class="icono-tarjeta-servicio">
                                <i class="fas fa-sync-alt"></i>
                            </div>
                        </div>
                        <div class="contenido-tarjeta-servicio">
                            <div class="titulo-tarjeta-servicio">Renovación de Certificación</div>
                            <div class="valor-tarjeta-servicio">$6,500 MXN</div>
                            <div class="descripcion-tarjeta-servicio">Renovación anual de certificación</div>
                            <a href="#" class="enlace-tarjeta-servicio">
                                Ver Detalles <i class="fas fa-info-circle"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function generarDocumentacion() {
    return `
        <section id="documentacion" class="seccion-activa">
            <div class="tarjeta-contenido">
                <div class="encabezado-seccion">
                    <div>
                        <h2 class="titulo-seccion">Gestión Documental</h2>
                        <p class="subtitulo-seccion">Documentación de clientes y certificaciones</p>
                    </div>
                    <div class="buscador-maya">
                        <i class="fas fa-search"></i>
                        <input type="text" placeholder="Buscar documentos...">
                    </div>
                </div>
                
                <div class="contenedor-filtros">
                    <button class="btn-maya-secundario">
                        <i class="fas fa-folder"></i> Todos los Documentos
                    </button>
                    <button class="btn-maya-secundario">
                        <i class="fas fa-file-pdf"></i> Formatos
                    </button>
                    <button class="btn-maya-secundario">
                        <i class="fas fa-file-contract"></i> Contratos
                    </button>
                    <button class="btn-maya-secundario">
                        <i class="fas fa-certificate"></i> Certificados
                    </button>
                </div>
                
                <div class="contenedor-tabla">
                    <table class="tabla-maya">
                        <thead>
                            <tr>
                                <th>Documento</th>
                                <th>Cliente</th>
                                <th>Tipo</th>
                                <th>Fecha Subida</th>
                                <th>Estatus</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Solicitud_Certificacion_001.pdf</td>
                                <td>AGRÍCOLA ORGÁNICA S.A. DE C.V.</td>
                                <td>Solicitud</td>
                                <td>25/11/2025</td>
                                <td><span class="badge-estado aprobado"><i class="fas fa-circle"></i> Aprobado</span></td>
                                <td>
                                    <div class="botones-accion">
                                        <button class="btn-maya ver" title="Ver"><i class="fas fa-eye"></i></button>
                                        <button class="btn-maya descargar" title="Descargar"><i class="fas fa-download"></i></button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    `;
}

function generarUsuarios() {
    return `
        <section id="usuarios" class="seccion-activa">
            <div class="tarjeta-contenido">
                <div class="encabezado-seccion">
                    <div>
                        <h2 class="titulo-seccion">Gestión de Usuarios</h2>
                        <p class="subtitulo-seccion">Administración de usuarios del sistema</p>
                    </div>
                    <button class="btn-maya-primario" id="btn-nuevo-usuario">
                        <i class="fas fa-user-plus"></i> Nuevo Usuario
                    </button>
                </div>
                
                <div class="buscador-maya" style="margin-bottom: 20px;">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Buscar usuarios...">
                </div>
                
                <div class="contenedor-tabla">
                    <table class="tabla-maya">
                        <thead>
                            <tr>
                                <th>Usuario</th>
                                <th>Nombre Completo</th>
                                <th>Rol</th>
                                <th>Email</th>
                                <th>Último Acceso</th>
                                <th>Estatus</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>admin</td>
                                <td>Administrador Sistema</td>
                                <td><span class="badge-estado completado">Administrador</span></td>
                                <td>admin@maya.bio</td>
                                <td>28/11/2025 10:30</td>
                                <td><span class="badge-estado aprobado"><i class="fas fa-circle"></i> Activo</span></td>
                                <td>
                                    <div class="botones-accion">
                                        <button class="btn-maya editar" title="Editar"><i class="fas fa-edit"></i></button>
                                        <button class="btn-maya eliminar" title="Desactivar"><i class="fas fa-user-slash"></i></button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    `;
}



function configurarEventosGlobales() {
    const btnConfiguracion = document.getElementById('btn-configuracion');
    const modalConfiguracion = document.getElementById('modal-configuracion');
    const modalCerrar = document.getElementById('modal-cerrar');
    const cancelarConfig = document.getElementById('cancelar-configuracion');
    const guardarConfig = document.getElementById('guardar-configuracion');
    
    if (btnConfiguracion) {
        btnConfiguracion.addEventListener('click', () => {
            modalConfiguracion.classList.add('activo');
        });
    }
    
    if (modalCerrar) {
        modalCerrar.addEventListener('click', () => {
            modalConfiguracion.classList.remove('activo');
        });
    }
    
    if (cancelarConfig) {
        cancelarConfig.addEventListener('click', () => {
            modalConfiguracion.classList.remove('activo');
        });
    }
    
    if (guardarConfig) {
        guardarConfig.addEventListener('click', () => {
            guardarConfiguracion();
            modalConfiguracion.classList.remove('activo');
        });
    }
    
    

    if (modalConfiguracion) {
        modalConfiguracion.addEventListener('click', (e) => {
            if (e.target === modalConfiguracion) {
                modalConfiguracion.classList.remove('activo');
            }
        });
    }
    
        
    document.addEventListener('click', (e) => {
        if (e.target.closest('.enlace-estadistica')) {
            e.preventDefault();
            const enlace = e.target.closest('.enlace-estadistica');
            const seccion = enlace.getAttribute('data-seccion');
            
            if (seccion) {
                const enlaceNav = document.querySelector(`[data-seccion="${seccion}"]`);
                if (enlaceNav) {
                    enlaceNav.click();
                }
            }
        }
        
    
        if (e.target.closest('.btn-maya')) {
            const boton = e.target.closest('.btn-maya');
            manejarAccionBoton(boton);
        }
    });
}

function configurarEventosSeccion(seccion) {
    switch(seccion) {
        case 'solicitudes':
            configurarEventosSolicitudes();
            break;
        case 'clientes':
            configurarEventosClientes();
            break;
        case 'catalogo-servicios':
            configurarEventosServicios();
            break;
        case 'documentacion':
            configurarEventosDocumentacion();
            break;
        case 'usuarios':
            configurarEventosUsuarios();
            break;
    }
        
    configurarBuscadores();
}

function configurarEventosSolicitudes() {
    const btnNuevaSolicitud = document.getElementById('btn-nueva-solicitud');
    const selectorRegistros = document.querySelector('#solicitudes select');
    
    if (btnNuevaSolicitud) {
        btnNuevaSolicitud.addEventListener('click', () => {
            alert('Redirigiendo a formulario de nueva solicitud ...');
        });
    }
    
    if (selectorRegistros) {
        selectorRegistros.addEventListener('change', (e) => {
            const registros = parseInt(e.target.value);
            console.log(`Mostrando ${registros} registros por página`);
        });
    }
}

function configurarEventosClientes() {
    const btnNuevoCliente = document.getElementById('btn-nuevo-cliente');
    const btnRegresar = document.getElementById('btn-regresar-clientes');
    const formulario = document.getElementById('formulario-cliente');
    
    if (btnNuevoCliente) {
        btnNuevoCliente.addEventListener('click', () => {
            const contenedorLista = document.querySelector('#clientes .tarjeta-contenido');
            const contenedorFormulario = document.getElementById('formulario-cliente-contenedor');
            
            if (contenedorLista && contenedorFormulario) {
                contenedorLista.classList.add('oculto');
                contenedorFormulario.classList.remove('oculto');
            }
        });
    }
    


    if (btnRegresar) {
        btnRegresar.addEventListener('click', () => {
            const contenedorLista = document.querySelector('#clientes .tarjeta-contenido');
            const contenedorFormulario = document.getElementById('formulario-cliente-contenedor');
            
            if (contenedorLista && contenedorFormulario) {
                contenedorLista.classList.remove('oculto');
                contenedorFormulario.classList.add('oculto');
            }
        });
    }
    
    if (formulario) {
        formulario.addEventListener('submit', (e) => {
            e.preventDefault();
            guardarCliente();
        });
    }
}

function configurarEventosServicios() {
    const btnAgregarServicio = document.getElementById('btn-agregar-servicio');
    
    if (btnAgregarServicio) {
        btnAgregarServicio.addEventListener('click', () => {
            alert('Redirigiendo a formulario de nuevo servicio...');
        });
    }
}

function configurarEventosDocumentacion() {
    const filtros = document.querySelectorAll('#documentacion .btn-maya-secundario');
    
    filtros.forEach(filtro => {
        filtro.addEventListener('click', () => {
            const tipo = filtro.textContent.trim();
            console.log(`Filtrando por: ${tipo}`);
        });
    });
}

function configurarEventosUsuarios() {
    const btnNuevoUsuario = document.getElementById('btn-nuevo-usuario');
    
    if (btnNuevoUsuario) {
        btnNuevoUsuario.addEventListener('click', () => {
            alert('Redirigiendo a formulario de nuevo usuario...');
        });
    }
}

function configurarBuscadores() {
    const buscadores = document.querySelectorAll('.buscador-maya input');
    
    buscadores.forEach(buscador => {
        buscador.addEventListener('input', (e) => {
            const termino = e.target.value.toLowerCase();
            const tabla = e.target.closest('.tarjeta-contenido')?.querySelector('tbody');
            
            if (tabla) {
                const filas = tabla.querySelectorAll('tr');
                filas.forEach(fila => {
                    const texto = fila.textContent.toLowerCase();
                    fila.style.display = texto.includes(termino) ? '' : 'none';
                });
            }
        });
    });
}


function guardarConfiguracion() {
    const notificaciones = document.querySelector('#modal-configuracion input[type="checkbox"]').checked;
    const modoOscuro = document.querySelectorAll('#modal-configuracion input[type="checkbox"]')[1]?.checked;
    
    EstadoApp.configuracion.notificaciones = notificaciones;
    EstadoApp.configuracion.modoOscuro = modoOscuro;
    
    alert('✅ Configuración guardada correctamente');
}

function guardarCliente() {
    const formulario = document.getElementById('formulario-cliente');
    const datos = {
        regimenFiscal: document.getElementById('regimen-fiscal').value,
        razonSocial: document.getElementById('razon-social').value,
        curp: document.getElementById('curp').value,
        calleNumero: document.getElementById('calle-numero').value,
        colonia: document.getElementById('colonia').value,
        alcaldia: document.getElementById('alcaldia').value,
        codigoPostal: document.getElementById('codigo-postal').value,
        telefonoMovil: document.getElementById('telefono-movil').value,
        email: document.getElementById('email').value
    };
    



    if (!validarFormularioCliente(datos)) {
        return;
    }
    
    console.log('📋 Guardando cliente:', datos);
    alert('✅ Cliente registrado exitosamente');
    
    

    formulario.reset();
    
    
    document.getElementById('btn-regresar-clientes').click();
}

function validarFormularioCliente(datos) {
    if (!datos.regimenFiscal) {
        alert('❌ Por favor, seleccione un régimen fiscal');
        return false;
    }
    
    if (!datos.razonSocial.trim()) {
        alert('❌ Por favor, ingrese la razón social');
        return false;
    }
    
    if (!/^[A-Z]{4}[0-9]{6}[A-Z0-9]{8}$/.test(datos.curp)) {
        alert('❌ El CURP debe tener 18 caracteres alfanuméricos válidos');
        return false;
    }
    
    if (!/^\d{5}$/.test(datos.codigoPostal)) {
        alert('❌ El código postal debe tener 5 dígitos');
        return false;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)) {
        alert('❌ Por favor, ingrese un correo electrónico válido');
        return false;
    }
    
    return true;
}

function manejarAccionBoton(boton) {
    const clase = boton.className;
    
    if (clase.includes('ver')) {
        alert('🔍 Mostrando detalles...');
    } else if (clase.includes('editar')) {
        alert('✏️ Editando registro...');
    } else if (clase.includes('descargar')) {
        alert('📥 Descargando documento...');
    } else if (clase.includes('eliminar')) {
        if (confirm('¿Está seguro de eliminar este registro?')) {
            boton.closest('tr').remove();
        }
    }
}

window.MAYADashboard = {
    EstadoApp,
    DatosSolicitudes,
    cargarSeccion,
    actualizarFecha
};