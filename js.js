// ============================================================
// 1. DEFINIR SUBPÁGINAS Y LEYENDAS
// ============================================================
const defaultBoundsMap = {
    suelos: { north: 10.349, south: 10.288, east: -72.279, west: -72.402 },
    limites: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    aptitud: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    inundacion: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    vegetacion: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    deforestacion: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    canadas: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    agua: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    educacion: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    salud: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 },
    tenencia: { north: 10.355, south: 10.283, east: -72.273, west: -72.406 }
};

const layers = [
    {
        id: 'suelos',
        title: 'COMPOSICIÓN DE SUELOS',
        legendTitle: 'Tipos de Suelo',
        legend: [
            { color: '#F4A460', label: 'Entisoles' },
            { color: '#FFFF00', label: 'Inceptisoles' },
            { color: '#90EE90', label: 'Mollisoles' },
            { color: '#8B4513', label: 'Alfisoles' },
            { color: '#A52A2A', label: 'Ultisoles' },
            { color: '#00008B', label: 'Vertisoles' },
            { color: '#87CEEB', label: 'Cuerpos de Agua (7)' }
        ],
        overlayUrl: 'img/suelos.png',
        bounds: { ...defaultBoundsMap.suelos }
    },
    {
        id: 'limites',
        title: 'LÍMITES POLÍTICO-TERRITORIALES',
        legendTitle: 'Parroquias y Accesos',
        legend: [
            { color: '#A0522D', label: 'Parroquia El Rosario' },
            { color: '#FF0000', label: 'Carretera Troncal 6' },
            { color: '#000000', label: 'Límite Municipal' }
        ],
        overlayUrl: 'img/limites.png',
        bounds: { ...defaultBoundsMap.limites }
    },
    {
        id: 'aptitud',
        title: 'APTITUD AGROPECUARIA',
        legendTitle: 'Clases de Aptitud',
        legend: [
            { color: '#006400', label: 'Aptitud Muy Alta' },
            { color: '#228B22', label: 'Aptitud Alta' },
            { color: '#90EE90', label: 'Aptitud Moderada' },
            { color: '#4682B4', label: 'Zonas No Aptas ' }
        ],
        overlayUrl: 'img/aptitud.png',
        bounds: { ...defaultBoundsMap.aptitud }
    },
    {
        id: 'inundacion',
        title: 'RIESGO DE INUNDACIÓN',
        legendTitle: 'Niveles de Riesgo',
        legend: [
            { color: '#FF0000', label: 'Riesgo Alto' },
            { color: '#FFA500', label: 'Riesgo Medio' },
            { color: '#FFFF00', label: 'Riesgo Bajo' }
        ],
        overlayUrl: 'img/inundacion.png',
        bounds: { ...defaultBoundsMap.inundacion }
    },
    {
        id: 'vegetacion',
        title: 'VEGETACIÓN',
        legendTitle: 'Cobertura Vegetal',
        legend: [
            { color: '#32CD32', label: 'Bosque Tropófilo Semi-decíduo' },
            { color: '#ADFF2F', label: 'Matorral Xerófilo y Bosque Seco' },
            { color: '#FFFF00', label: 'Sabana Arbustiva y Herbazales' },
            { color: '#D3D3D3', label: 'Áreas de Intervención Antrópica' }
        ],
        overlayUrl: 'img/vegetacion.png',
        bounds: { ...defaultBoundsMap.vegetacion }
    },
    {
        id: 'deforestacion',
        title: 'USO DE LA TIERRA: DEFORESTACIÓN',
        legendTitle: 'Cambio de Cobertura',
        legend: [
            { color: '#228B22', label: 'Área Protegida: Parque Nacional' },
            { color: '#90EE90', label: 'Bosque de Piedemonte' },
            { color: '#F5DEB3', label: 'Pastizales y Ganadería' },
            { color: '#FFD700', label: 'Zonas de Cultivos Intensivos' },
            { color: '#FF8C00', label: 'Deforestación Reciente' },
            { color: '#808080', label: 'Áreas Urbanas e Infraestructura' }
        ],
        overlayUrl: 'img/deforestacion.png',
        bounds: { ...defaultBoundsMap.deforestacion }
    },
    {
        id: 'canadas',
        title: 'CAÑADAS Y OBRAS DE EMBAULADO',
        legendTitle: 'Drenaje Urbano y Rural',
        legend: [
            { color: '#00008B', label: 'Cañadas y Drenajes (Cauces Princ.)' }
        ],
        overlayUrl: 'img/canadas.png',
        bounds: { ...defaultBoundsMap.canadas }
    },
    {
        id: 'agua',
        title: 'RED DE AGUA POTABLE Y POZOS',
        legendTitle: 'Infraestructura Hídrica',
        legend: [
            { color: '#00CED1', label: 'Pozos Profundos Operativos' },
            { color: '#0000FF', label: 'Tanques de Almacenamiento' }
        ],
        overlayUrl: 'img/agua.png',
        bounds: { ...defaultBoundsMap.agua }
    },
    {
        id: 'educacion',
        title: 'INFRAESTRUCTURA EDUCATIVA',
        legendTitle: 'Establecimientos Educativos',
        legend: [
            { color: '#304add', label: 'U.E Nacional Tibaldo José Almarza Rincon' },
            { color: '#FFD700', label: 'Liceo Nacional Julio Cesar Salas' },
            { color: '#228B22', label: 'Escuela Básica Nacional Ziruma' },
            { color: '#b4410c', label: 'U.E.A Sierra de Perijá' },
            { color: '#575655', label: 'U.E Candida Maria De Jesus "Fé y Alegria"' },
            { color: '#141414', label: 'L.N.B La Villa "Creación la Villa""' }
        ],
        overlayUrl: 'img/educacion.png',
        bounds: { ...defaultBoundsMap.educacion }
    },
    {
        id: 'salud',
        title: 'CENTROS DE SALUD Y RED ASISTENCIAL',
        legendTitle: 'Red Asistencial de Salud',
        legend: [
            { color: '#8B0000', label: 'Hospital I Nuestra Señora del Rosario' },
            { color: '#ff4800', label: 'C.D.I San Andres' },
            { color: '#FFD700', label: 'C.D.I Ilapeca' }
        ],
        overlayUrl: 'img/salud.png',
        bounds: { ...defaultBoundsMap.salud }
    },
    {
        id: 'tenencia',
        title: 'TENENCIA DE LA TIERRA: EJIDAS Y INTI',
        legendTitle: 'Zonas de Tenencia de Tierra',
        legend: [
            { color: '#049718', label: 'Tierras Ejidas (Municipales)' },
            { color: '#b4b20e', label: 'Fundos Zamoranos (INTI)' }
        ],
        overlayUrl: 'img/tenencia.png',
        bounds: { ...defaultBoundsMap.tenencia }
    }
];

// ============================================================
// 2. VARIABLES GLOBALES Y FUNCIONES DE MEMORIA
// ============================================================
let map;
let currentOverlay = null;
let calibrationMarkers = [];
let activeLayer = null;
let controlRefs = {};

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('sidebar-collapsed');
    
    setTimeout(() => {
        if(map) google.maps.event.trigger(map, 'resize');
    }, 300);
}

function loadAllSavedBounds() {
    layers.forEach(layer => {
        const saved = localStorage.getItem(`bounds_${layer.id}`);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (parsed.north !== undefined && parsed.south !== undefined && 
                    parsed.east !== undefined && parsed.west !== undefined) {
                    layer.bounds = { ...parsed };
                }
            } catch (e) {
                console.error(`Error al cargar bounds de ${layer.id}:`, e);
            }
        }
    });
}

function saveBounds(layerId, bounds) {
    localStorage.setItem(`bounds_${layerId}`, JSON.stringify(bounds));
    const layer = layers.find(l => l.id === layerId);
    if (layer) {
        layer.bounds = { ...bounds };
    }
}

function initMap() {
    // FORZAR CALIBRACIÓN FIJA
    layers.forEach(layer => {
        localStorage.removeItem(`bounds_${layer.id}`);
        layer.bounds = { ...defaultBoundsMap[layer.id] };
    });

    const center = { lat: 10.325, lng: -72.315 };

    map = new google.maps.Map(document.getElementById('map'), {
        center: center,
        zoom: 10,
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true,
        zoomControl: true
    });

    initCalibrationControls();

    const menuList = document.getElementById('menu-list');
    layers.forEach((layer) => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.textContent = layer.title;
        div.dataset.id = layer.id;
        div.addEventListener('click', () => selectLayer(layer, div));
        menuList.appendChild(div);
    });

    if (layers.length > 0) {
        const firstItem = menuList.querySelector('.menu-item');
        selectLayer(layers[0], firstItem);
    }

    makeDraggable(document.getElementById('legend'), document.getElementById('legend-header'));
    makeDraggable(document.getElementById('calibration-panel'), document.getElementById('calibration-header'));
}

function selectLayer(layer, menuElement) {
    activeLayer = layer;

    document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
    menuElement.classList.add('active');

    document.getElementById('top-bar').textContent = layer.title;

    const legendDiv = document.getElementById('legend');
    const legendTitle = document.getElementById('legend-title');
    const legendBody = document.getElementById('legend-body');

    legendTitle.textContent = layer.legendTitle;
    legendBody.innerHTML = '';
    layer.legend.forEach(item => {
        const row = document.createElement('div');
        row.className = 'legend-row';
        row.innerHTML = `<div class="legend-color" style="background:${item.color}"></div><span>${item.label}</span>`;
        legendBody.appendChild(row);
    });
    
    legendDiv.style.display = 'flex'; 

    if (currentOverlay) {
        currentOverlay.setMap(null);
        currentOverlay = null;
    }

    if (layer.overlayUrl) {
        currentOverlay = new google.maps.GroundOverlay(
            layer.overlayUrl,
            layer.bounds,
            { 
                opacity: 0.85,
                clickable: false
            }
        );
        currentOverlay.setMap(map);
    }

    updateCalibrationMarkers(layer.bounds);
    syncCalibrationControls(layer);
}

function updateCalibrationMarkers(bounds) {
    calibrationMarkers.forEach(m => m.setMap(null));
    calibrationMarkers = [];

    const corners = [
        { lat: bounds.north, lng: bounds.west },
        { lat: bounds.north, lng: bounds.east },
        { lat: bounds.south, lng: bounds.west },
        { lat: bounds.south, lng: bounds.east }
    ];

    corners.forEach(pos => {
        const marker = new google.maps.Marker({
            position: pos,
            map: map,
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 8,
                fillColor: '#ff0000',
                fillOpacity: 1,
                strokeColor: '#fff',
                strokeWeight: 2
            }
        });
        calibrationMarkers.push(marker);
    });
}

function syncCalibrationControls(layer) {
    if (!layer || !layer.bounds || !controlRefs.north) return;

    controlRefs.north.num.value    = layer.bounds.north;
    controlRefs.north.slider.value = layer.bounds.north;
    controlRefs.south.num.value    = layer.bounds.south;
    controlRefs.south.slider.value = layer.bounds.south;
    controlRefs.east.num.value     = layer.bounds.east;
    controlRefs.east.slider.value  = layer.bounds.east;
    controlRefs.west.num.value     = layer.bounds.west;
    controlRefs.west.slider.value  = layer.bounds.west;
}

function initCalibrationControls() {
    controlRefs = {
        north: { slider: document.getElementById('cN'), num: document.getElementById('num-n') },
        south: { slider: document.getElementById('cS'), num: document.getElementById('num-s') },
        east:  { slider: document.getElementById('cE'), num: document.getElementById('num-e') },
        west:  { slider: document.getElementById('cW'), num: document.getElementById('num-w') }
    };

    function updateBoundsFromInputs() {
        if (!activeLayer) return;

        const newBounds = {
            north: parseFloat(controlRefs.north.num.value) || defaultBoundsMap[activeLayer.id].north,
            south: parseFloat(controlRefs.south.num.value) || defaultBoundsMap[activeLayer.id].south,
            east:  parseFloat(controlRefs.east.num.value)  || defaultBoundsMap[activeLayer.id].east,
            west:  parseFloat(controlRefs.west.num.value)  || defaultBoundsMap[activeLayer.id].west
        };

        saveBounds(activeLayer.id, newBounds);

        if (currentOverlay) {
            currentOverlay.setMap(null);
            currentOverlay = new google.maps.GroundOverlay(
                activeLayer.overlayUrl,
                newBounds,
                { opacity: 0.85 }
            );
            currentOverlay.setMap(map);
        }
        updateCalibrationMarkers(newBounds);
    }

    Object.keys(controlRefs).forEach(key => {
        controlRefs[key].slider.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            controlRefs[key].num.value = val;
            updateBoundsFromInputs();
        });
    });

    Object.keys(controlRefs).forEach(key => {
        controlRefs[key].num.addEventListener('input', (e) => {
            let val = parseFloat(e.target.value);
            if (!isNaN(val)) {
                const min = parseFloat(controlRefs[key].slider.min);
                const max = parseFloat(controlRefs[key].slider.max);
                val = Math.max(min, Math.min(max, val));
                controlRefs[key].slider.value = val;
                updateBoundsFromInputs();
            }
        });

        controlRefs[key].num.addEventListener('blur', (e) => {
            let val = parseFloat(e.target.value);
            if (!isNaN(val)) {
                val = Math.max(parseFloat(controlRefs[key].slider.min), Math.min(parseFloat(controlRefs[key].slider.max), val));
                e.target.value = val.toFixed(3);
                controlRefs[key].slider.value = val;
                updateBoundsFromInputs();
            }
        });
    });

    document.getElementById('btn-copy').addEventListener('click', () => {
        if (!activeLayer) return;
        const text = JSON.stringify(activeLayer.bounds, null, 2);
        navigator.clipboard.writeText(text).then(() => {
            alert(`¡Bounds de "${activeLayer.title}" copiados!\n\n` + text);
        }).catch(err => {
            alert('Error al copiar: ' + err);
        });
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
        if (!activeLayer) return;
        if (confirm(`¿Estás seguro de que quieres restablecer los valores por defecto de "${activeLayer.title}"?`)) {
            localStorage.removeItem(`bounds_${activeLayer.id}`);
            activeLayer.bounds = { ...defaultBoundsMap[activeLayer.id] };

            syncCalibrationControls(activeLayer);
            updateBoundsFromInputs();
        }
    });
}

function toggleMinimize(panelId) {
    const panel = document.getElementById(panelId);
    panel.classList.toggle('panel-minimized');
}

function makeDraggable(elmnt, header) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    let isDragging = false;

    if (header) {
        header.addEventListener('mousedown', dragMouseDown);
        header.addEventListener('touchstart', dragTouchStart, { passive: false });
    } else {
        elmnt.addEventListener('mousedown', dragMouseDown);
        elmnt.addEventListener('touchstart', dragTouchStart, { passive: false });
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        isDragging = true;
        
        document.addEventListener('mouseup', closeDragElement);
        document.addEventListener('mousemove', elementDrag);
    }

    function dragTouchStart(e) {
        if (e.touches.length === 1) {
            const touch = e.touches[0];
            pos3 = touch.clientX;
            pos4 = touch.clientY;
            isDragging = true;
            
            document.addEventListener('touchend', closeDragElement);
            document.addEventListener('touchmove', elementDragTouch, { passive: false });
        }
    }

    function elementDrag(e) {
        if (!isDragging) return;
        e = e || window.event;
        e.preventDefault();
        
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
        elmnt.style.bottom = 'auto'; 
        elmnt.style.right = 'auto';
    }

    function elementDragTouch(e) {
        if (!isDragging || e.touches.length !== 1) return;
        e.preventDefault(); 
        
        const touch = e.touches[0];
        pos1 = pos3 - touch.clientX;
        pos2 = pos4 - touch.clientY;
        pos3 = touch.clientX;
        pos4 = touch.clientY;
        
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
        elmnt.style.bottom = 'auto'; 
        elmnt.style.right = 'auto';
    }

    function closeDragElement() {
        isDragging = false;
        document.removeEventListener('mouseup', closeDragElement);
        document.removeEventListener('mousemove', elementDrag);
        document.removeEventListener('touchend', closeDragElement);
        document.removeEventListener('touchmove', elementDragTouch);
    }
}

// ============================================================
// 3. INICIALIZAR FECHA EN EL FOOTER
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const dateEl = document.getElementById('footer-date');
    if (dateEl) {
        const now = new Date();
        dateEl.textContent = now.getFullYear();
    }
});

window.initMap = initMap;
