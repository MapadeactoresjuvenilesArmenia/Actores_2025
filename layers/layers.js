var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Comunas_1 = new ol.format.GeoJSON();
var features_Comunas_1 = format_Comunas_1.readFeatures(json_Comunas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Comunas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Comunas_1.addFeatures(features_Comunas_1);
var lyr_Comunas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Comunas_1, 
                style: style_Comunas_1,
                popuplayertitle: 'Comunas',
                interactive: true,
                title: '<img src="styles/legend/Comunas_1.png" /> Comunas'
            });
var format_ActoresComunitarios_2 = new ol.format.GeoJSON();
var features_ActoresComunitarios_2 = format_ActoresComunitarios_2.readFeatures(json_ActoresComunitarios_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ActoresComunitarios_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ActoresComunitarios_2.addFeatures(features_ActoresComunitarios_2);
cluster_ActoresComunitarios_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_ActoresComunitarios_2
});
var lyr_ActoresComunitarios_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_ActoresComunitarios_2, 
                style: style_ActoresComunitarios_2,
                popuplayertitle: 'Actores Comunitarios',
                interactive: true,
    title: 'Actores Comunitarios<br />\
    <img src="styles/legend/ActoresComunitarios_2_0.png" /> Cabildo Indígena<br />\
    <img src="styles/legend/ActoresComunitarios_2_1.png" /> Colectivo<br />\
    <img src="styles/legend/ActoresComunitarios_2_2.png" /> Formación<br />\
    <img src="styles/legend/ActoresComunitarios_2_3.png" /> Organización<br />\
    <img src="styles/legend/ActoresComunitarios_2_4.png" /> Pedagogía Política<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Comunas_1.setVisible(true);lyr_ActoresComunitarios_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Comunas_1,lyr_ActoresComunitarios_2];
lyr_Comunas_1.set('fieldAliases', {'ENTITY': 'ENTITY', 'IDCOMUNA': 'IDCOMUNA', 'ACUERDO': 'ACUERDO', 'ANIO': 'ANIO', 'NOMBRE': 'NOMBRE', 'PREVADECI': 'PREVADECI', });
lyr_ActoresComunitarios_2.set('fieldAliases', {'Organizaci': 'Organizaci', 'Actividade': 'Actividade', 'Tipo de Ac': 'Tipo de Ac', 'Activos': 'Activos', 'Dirección': 'Dirección', 'Responsabl': 'Responsabl', 'Contacto': 'Contacto', 'Grupo Pobl': 'Grupo Pobl', 'Redes Soci': 'Redes Soci', 'mapa': 'mapa', 'coord_x': 'coord_x', 'coord_y': 'coord_y', });
lyr_Comunas_1.set('fieldImages', {'ENTITY': 'TextEdit', 'IDCOMUNA': 'TextEdit', 'ACUERDO': 'TextEdit', 'ANIO': 'TextEdit', 'NOMBRE': 'TextEdit', 'PREVADECI': 'TextEdit', });
lyr_ActoresComunitarios_2.set('fieldImages', {'Organizaci': 'TextEdit', 'Actividade': 'TextEdit', 'Tipo de Ac': '', 'Activos': 'TextEdit', 'Dirección': 'TextEdit', 'Responsabl': 'TextEdit', 'Contacto': 'TextEdit', 'Grupo Pobl': '', 'Redes Soci': '', 'mapa': 'TextEdit', 'coord_x': 'TextEdit', 'coord_y': 'TextEdit', });
lyr_Comunas_1.set('fieldLabels', {'ENTITY': 'hidden field', 'IDCOMUNA': 'no label', 'ACUERDO': 'hidden field', 'ANIO': 'hidden field', 'NOMBRE': 'no label', 'PREVADECI': 'hidden field', });
lyr_ActoresComunitarios_2.set('fieldLabels', {'Organizaci': 'no label', 'Actividade': 'no label', 'Tipo de Ac': 'no label', 'Activos': 'no label', 'Dirección': 'no label', 'Responsabl': 'no label', 'Contacto': 'no label', 'Grupo Pobl': 'no label', 'Redes Soci': 'no label', 'mapa': 'hidden field', 'coord_x': 'hidden field', 'coord_y': 'hidden field', });
lyr_ActoresComunitarios_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});