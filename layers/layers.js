var wms_layers = [];

        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: '<a href=""></a>',
                url: 'http://a.tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });var format_isolatedstudyareaparcels_1 = new ol.format.GeoJSON();
var features_isolatedstudyareaparcels_1 = format_isolatedstudyareaparcels_1.readFeatures(json_isolatedstudyareaparcels_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_isolatedstudyareaparcels_1 = new ol.source.Vector({
    attributions: '<a href=""></a>',
});
jsonSource_isolatedstudyareaparcels_1.addFeatures(features_isolatedstudyareaparcels_1);var lyr_isolatedstudyareaparcels_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_isolatedstudyareaparcels_1, 
                style: style_isolatedstudyareaparcels_1,
                title: '<img src="styles/legend/isolatedstudyareaparcels_1.png" /> isolatedstudyareaparcels'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_isolatedstudyareaparcels_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_isolatedstudyareaparcels_1];
lyr_isolatedstudyareaparcels_1.set('fieldAliases', {'id': 'id', 'sg26_code': 'sg26_code', 'str_name': 'str_name', 'zoning': 'zoning', 'lu_str_nam': 'lu_str_nam', 'lu_lgl_sts': 'lu_lgl_sts', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', 'property_n': 'property_n', 'property__': 'property__', 'deed_numbe': 'deed_numbe', 'ownership_': 'ownership_', 'registrati': 'registrati', 'property_s': 'property_s', });
lyr_isolatedstudyareaparcels_1.set('fieldImages', {'id': '', 'sg26_code': '', 'str_name': '', 'zoning': '', 'lu_str_nam': '', 'lu_lgl_sts': '', 'shape_leng': '', 'shape_area': '', 'property_n': '', 'property__': '', 'deed_numbe': '', 'ownership_': '', 'registrati': '', 'property_s': '', });
lyr_isolatedstudyareaparcels_1.set('fieldLabels', {'id': 'no label', 'sg26_code': 'header label', 'str_name': 'header label', 'zoning': 'header label', 'lu_str_nam': 'header label', 'lu_lgl_sts': 'header label', 'shape_leng': 'header label', 'shape_area': 'header label', 'property_n': 'header label', 'property__': 'header label', 'deed_numbe': 'header label', 'ownership_': 'header label', 'registrati': 'header label', 'property_s': 'header label', });
lyr_isolatedstudyareaparcels_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});