var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'ร้านอาหาร',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> ร้านอาหาร'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1];
lyr__1.set('fieldAliases', {'Name': 'Name', 'Address': 'Address', 'Location': 'Location', 'Price': 'Price', 'Cuisine': 'Cuisine', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'PhoneNumber': 'PhoneNumber', 'Url': 'Url', 'WebsiteUrl': 'WebsiteUrl', 'Award': 'Award', 'GreenStar': 'GreenStar', 'FacilitiesAndServices': 'FacilitiesAndServices', 'Description': 'Description', });
lyr__1.set('fieldImages', {'Name': '', 'Address': '', 'Location': '', 'Price': '', 'Cuisine': '', 'Longitude': '', 'Latitude': '', 'PhoneNumber': '', 'Url': '', 'WebsiteUrl': '', 'Award': '', 'GreenStar': '', 'FacilitiesAndServices': '', 'Description': '', });
lyr__1.set('fieldLabels', {'Name': 'no label', 'Address': 'no label', 'Location': 'no label', 'Price': 'no label', 'Cuisine': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', 'PhoneNumber': 'no label', 'Url': 'no label', 'WebsiteUrl': 'no label', 'Award': 'no label', 'GreenStar': 'no label', 'FacilitiesAndServices': 'no label', 'Description': 'no label', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});