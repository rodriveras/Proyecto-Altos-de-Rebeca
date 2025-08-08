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

        var lyr_Satelite_1 = new ol.layer.Tile({
            'title': 'Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_EsteroPichilluanco_2 = new ol.format.GeoJSON();
var features_EsteroPichilluanco_2 = format_EsteroPichilluanco_2.readFeatures(json_EsteroPichilluanco_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EsteroPichilluanco_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EsteroPichilluanco_2.addFeatures(features_EsteroPichilluanco_2);
var lyr_EsteroPichilluanco_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EsteroPichilluanco_2, 
                style: style_EsteroPichilluanco_2,
                popuplayertitle: 'Estero Pichilluanco',
                interactive: false,
                title: '<img src="styles/legend/EsteroPichilluanco_2.png" /> Estero Pichilluanco'
            });
var format_LimitedelProyecto_3 = new ol.format.GeoJSON();
var features_LimitedelProyecto_3 = format_LimitedelProyecto_3.readFeatures(json_LimitedelProyecto_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimitedelProyecto_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitedelProyecto_3.addFeatures(features_LimitedelProyecto_3);
var lyr_LimitedelProyecto_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitedelProyecto_3, 
                style: style_LimitedelProyecto_3,
                popuplayertitle: 'Limite del Proyecto',
                interactive: false,
                title: '<img src="styles/legend/LimitedelProyecto_3.png" /> Limite del Proyecto'
            });
var format_Rutadeacceso_4 = new ol.format.GeoJSON();
var features_Rutadeacceso_4 = format_Rutadeacceso_4.readFeatures(json_Rutadeacceso_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rutadeacceso_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rutadeacceso_4.addFeatures(features_Rutadeacceso_4);
var lyr_Rutadeacceso_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rutadeacceso_4, 
                style: style_Rutadeacceso_4,
                popuplayertitle: 'Ruta de acceso',
                interactive: false,
                title: '<img src="styles/legend/Rutadeacceso_4.png" /> Ruta de acceso'
            });
var format_FundoAltosdeRebeca_5 = new ol.format.GeoJSON();
var features_FundoAltosdeRebeca_5 = format_FundoAltosdeRebeca_5.readFeatures(json_FundoAltosdeRebeca_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FundoAltosdeRebeca_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FundoAltosdeRebeca_5.addFeatures(features_FundoAltosdeRebeca_5);
var lyr_FundoAltosdeRebeca_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FundoAltosdeRebeca_5, 
                style: style_FundoAltosdeRebeca_5,
                popuplayertitle: 'Fundo Altos de Rebeca',
                interactive: true,
    title: 'Fundo Altos de Rebeca<br />\
    <img src="styles/legend/FundoAltosdeRebeca_5_0.png" /> Disponible<br />\
    <img src="styles/legend/FundoAltosdeRebeca_5_1.png" /> Reservada<br />\
    <img src="styles/legend/FundoAltosdeRebeca_5_2.png" /> Vendida<br />' });
var format_Parcelasde24990000_6 = new ol.format.GeoJSON();
var features_Parcelasde24990000_6 = format_Parcelasde24990000_6.readFeatures(json_Parcelasde24990000_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parcelasde24990000_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parcelasde24990000_6.addFeatures(features_Parcelasde24990000_6);
var lyr_Parcelasde24990000_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parcelasde24990000_6, 
                style: style_Parcelasde24990000_6,
                popuplayertitle: 'Parcelas de $ 24.990.000',
                interactive: false,
                title: '<img src="styles/legend/Parcelasde24990000_6.png" /> Parcelas de $ 24.990.000'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Satelite_1.setVisible(true);lyr_EsteroPichilluanco_2.setVisible(true);lyr_LimitedelProyecto_3.setVisible(true);lyr_Rutadeacceso_4.setVisible(true);lyr_FundoAltosdeRebeca_5.setVisible(true);lyr_Parcelasde24990000_6.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Satelite_1,lyr_EsteroPichilluanco_2,lyr_LimitedelProyecto_3,lyr_Rutadeacceso_4,lyr_FundoAltosdeRebeca_5,lyr_Parcelasde24990000_6];
lyr_EsteroPichilluanco_2.set('fieldAliases', {'objectid': 'objectid', 'fid_drenes': 'fid_drenes', 'cod_comuna': 'cod_comuna', 'shape_leng': 'shape_leng', 'st_length_': 'st_length_', 'Nombre': 'Nombre', 'Dren_Tipo': 'Dren_Tipo', 'Region': 'Region', 'Provincia': 'Provincia', 'Comuna': 'Comuna', });
lyr_LimitedelProyecto_3.set('fieldAliases', {'id': 'id', });
lyr_Rutadeacceso_4.set('fieldAliases', {'Distancia': 'Distancia', });
lyr_FundoAltosdeRebeca_5.set('fieldAliases', {'Nº': 'Nº', 'Estado': 'Estado', 'Ha': 'Ha', 'Precio': 'Precio', });
lyr_Parcelasde24990000_6.set('fieldAliases', {'Nº': 'Nº', 'Estado': 'Estado', 'Ha': 'Ha', 'Precio': 'Precio', });
lyr_EsteroPichilluanco_2.set('fieldImages', {'objectid': 'TextEdit', 'fid_drenes': 'TextEdit', 'cod_comuna': 'TextEdit', 'shape_leng': 'TextEdit', 'st_length_': 'TextEdit', 'Nombre': 'TextEdit', 'Dren_Tipo': 'TextEdit', 'Region': 'TextEdit', 'Provincia': 'TextEdit', 'Comuna': 'TextEdit', });
lyr_LimitedelProyecto_3.set('fieldImages', {'id': 'TextEdit', });
lyr_Rutadeacceso_4.set('fieldImages', {'Distancia': 'TextEdit', });
lyr_FundoAltosdeRebeca_5.set('fieldImages', {'Nº': 'TextEdit', 'Estado': 'TextEdit', 'Ha': 'TextEdit', 'Precio': 'TextEdit', });
lyr_Parcelasde24990000_6.set('fieldImages', {'Nº': 'TextEdit', 'Estado': 'TextEdit', 'Ha': 'TextEdit', 'Precio': 'TextEdit', });
lyr_EsteroPichilluanco_2.set('fieldLabels', {'objectid': 'no label', 'fid_drenes': 'no label', 'cod_comuna': 'no label', 'shape_leng': 'no label', 'st_length_': 'no label', 'Nombre': 'no label', 'Dren_Tipo': 'no label', 'Region': 'no label', 'Provincia': 'no label', 'Comuna': 'no label', });
lyr_LimitedelProyecto_3.set('fieldLabels', {'id': 'no label', });
lyr_Rutadeacceso_4.set('fieldLabels', {'Distancia': 'no label', });
lyr_FundoAltosdeRebeca_5.set('fieldLabels', {'Nº': 'inline label - always visible', 'Estado': 'inline label - always visible', 'Ha': 'inline label - always visible', 'Precio': 'inline label - always visible', });
lyr_Parcelasde24990000_6.set('fieldLabels', {'Nº': 'inline label - always visible', 'Estado': 'inline label - always visible', 'Ha': 'no label', 'Precio': 'no label', });
lyr_Parcelasde24990000_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});