var wms_layers = [];


        var lyr_ESRIShadedRelief_0 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PenggunaanLahanAmpekKoto_1 = new ol.format.GeoJSON();
var features_PenggunaanLahanAmpekKoto_1 = format_PenggunaanLahanAmpekKoto_1.readFeatures(json_PenggunaanLahanAmpekKoto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PenggunaanLahanAmpekKoto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PenggunaanLahanAmpekKoto_1.addFeatures(features_PenggunaanLahanAmpekKoto_1);
var lyr_PenggunaanLahanAmpekKoto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PenggunaanLahanAmpekKoto_1, 
                style: style_PenggunaanLahanAmpekKoto_1,
                popuplayertitle: 'Penggunaan Lahan Ampek Koto',
                interactive: true,
    title: 'Penggunaan Lahan Ampek Koto<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKoto_1_0.png" /> Hutan<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKoto_1_1.png" /> Kebun<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKoto_1_2.png" /> Pasir<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKoto_1_3.png" /> Permukiman<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKoto_1_4.png" /> Rawa<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKoto_1_5.png" /> Sawah<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKoto_1_6.png" /> Sungai<br />\
    <img src="styles/legend/PenggunaanLahanAmpekKoto_1_7.png" /> <br />' });

lyr_ESRIShadedRelief_0.setVisible(true);lyr_PenggunaanLahanAmpekKoto_1.setVisible(true);
var layersList = [lyr_ESRIShadedRelief_0,lyr_PenggunaanLahanAmpekKoto_1];
lyr_PenggunaanLahanAmpekKoto_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Tutupan La': 'Tutupan La', 'Nilai Cp': 'Nilai Cp', });
lyr_PenggunaanLahanAmpekKoto_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Tutupan La': 'TextEdit', 'Nilai Cp': 'TextEdit', });
lyr_PenggunaanLahanAmpekKoto_1.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Tutupan La': 'inline label - always visible', 'Nilai Cp': 'inline label - visible with data', });
lyr_PenggunaanLahanAmpekKoto_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});