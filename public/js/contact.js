/*--------------------------------------------------
Function Contact Formular
---------------------------------------------------*/	
		
	function ContactForm() {
		var $form = jQuery('#contactform');
		if (!$form.length || $form.attr('data-react-bound') === '1') {
			return false;
		}

		$form.off('submit.liden').on('submit.liden', function(e) {
			e.preventDefault();
			var name = jQuery('#name').val() ? String(jQuery('#name').val()).trim() : '';
			var email = jQuery('#email').val() ? String(jQuery('#email').val()).trim() : '';
			var comments = jQuery('#comments').val() ? String(jQuery('#comments').val()).trim() : '';
			var verify = jQuery('#verify').val() ? String(jQuery('#verify').val()).trim() : '';
			var $submitBtn = jQuery('#submit');

			var showStatus = function(msg) {
				var $msg = jQuery('#message');
				if (!$msg.length) {
					$msg = jQuery('<div id="message" style="color:#ffba00;margin-bottom:20px;font-size:16px;"></div>');
					$form.before($msg);
				}
				$msg.text(msg);
			};

			if (verify !== '4') {
				showStatus('Captcha validation failed! (1 + 3 = 4)');
				return;
			}

			$submitBtn.prop('disabled', true).text('Sending Message...');
			showStatus('Sending message...');

			fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name: name, email: email, comments: comments })
			})
			.then(function(res) { return res.json().then(function(data) { return { ok: res.ok, data: data }; }); })
			.then(function(result) {
				if (result.ok && result.data && result.data.success) {
					showStatus(result.data.message || 'Thank you! Your message has been sent successfully.');
					$form[0].reset();
				} else {
					showStatus((result.data && result.data.message) || 'Failed to send message. Please try again.');
				}
			})
			.catch(function() {
				showStatus('An error occurred while sending your message.');
			})
			.finally(function() {
				$submitBtn.prop('disabled', false).text('Send Mail');
			});
		});

		jQuery('#copy-email').off('click.liden').on('click.liden', function() {
			if (navigator.clipboard) {
				navigator.clipboard.writeText('contact@liden.in');
			}
			var $span = jQuery(this).find('span');
			$span.text('Copied');
			setTimeout(function() { $span.text('contact@liden.in'); }, 2000);
		});

		return false;
	}//End ContactForm	


/*--------------------------------------------------
Function Contact Map
---------------------------------------------------*/	
	
	window.gm_authFailure = function() {
		var mapCanvas = document.getElementById("map_canvas");
		if (mapCanvas && !mapCanvas.querySelector('iframe')) {
			mapCanvas.innerHTML = '<iframe width="100%" height="100%" frameborder="0" style="border:0; width:100%; height:100%; min-height:500px; filter: grayscale(100%) invert(92%) contrast(120%);" src="https://maps.google.com/maps?q=India&t=&z=5&ie=UTF8&iwloc=&output=embed" allowfullscreen></iframe>';
		}
	};

	function ContactMap() {	
	
		if( jQuery('#map_canvas').length > 0 ){
			if (typeof google === 'undefined' || typeof google.maps === 'undefined') {
				window.gm_authFailure();
				return false;
			}
			try {
				var latlng = new google.maps.LatLng(43.270441,6.640888);
				var settings = {
					zoom: 15,
					disableDefaultUI: true,
					center: new google.maps.LatLng(43.270441,6.640888),
					mapTypeControl: false,
					scrollwheel: false,
					draggable: true,
					panControl:false,
					scaleControl: false,
					zoomControl: false,
					streetViewControl:false,
					navigationControl: false
				};			
				var newstyle = [
					{
						"featureType": "all",
						"elementType": "labels.text.fill",
						"stylers": [
							{ "saturation": 36 },
							{ "color": "#000000" },
							{ "lightness": 40 }
						]
					},
					{
						"featureType": "all",
						"elementType": "labels.text.stroke",
						"stylers": [
							{ "visibility": "on" },
							{ "color": "#000000" },
							{ "lightness": 16 }
						]
					},
					{
						"featureType": "all",
						"elementType": "labels.icon",
						"stylers": [
							{ "visibility": "off" }
						]
					},
					{
						"featureType": "administrative",
						"elementType": "geometry.fill",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 20 }
						]
					},
					{
						"featureType": "administrative",
						"elementType": "geometry.stroke",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 17 },
							{ "weight": 1.2 }
						]
					},
					{
						"featureType": "landscape",
						"elementType": "geometry",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 20 }
						]
					},
					{
						"featureType": "poi",
						"elementType": "geometry",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 21 }
						]
					},
					{
						"featureType": "road.highway",
						"elementType": "geometry.fill",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 17 }
						]
					},
					{
						"featureType": "road.highway",
						"elementType": "geometry.stroke",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 29 },
							{ "weight": 0.2 }
						]
					},
					{
						"featureType": "road.arterial",
						"elementType": "geometry",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 18 }
						]
					},
					{
						"featureType": "road.local",
						"elementType": "geometry",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 16 }
						]
					},
					{
						"featureType": "transit",
						"elementType": "geometry",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 19 }
						]
					},
					{
						"featureType": "water",
						"elementType": "geometry",
						"stylers": [
							{ "color": "#000000" },
							{ "lightness": 17 }
						]
					}
				];
				var mapOptions = {
					styles: newstyle,
					mapTypeControlOptions: {
						mapTypeIds: [google.maps.MapTypeId.ROADMAP, 'holver']
					}
				};
				var map = new google.maps.Map(document.getElementById("map_canvas"), settings);	
				var mapType = new google.maps.StyledMapType(newstyle, { name:"Grayscale" });    
				map.mapTypes.set('holver', mapType);
				map.setMapTypeId('holver');
							
				google.maps.event.addDomListener(window, "resize", function() {
					var center = map.getCenter();
					google.maps.event.trigger(map, "resize");
					map.setCenter(center);
				});	
				var contentString = '<div id="content-map-marker" style="text-align:center; padding-top:10px; padding-left:10px">'+
					'<div id="siteNotice"></div>'+
					'<h4 id="firstHeading" class="firstHeading" style="color:#000!important; font-weight:600; margin-bottom:0px;">Hello Friend!</h4>'+
					'<div id="bodyContent">'+
					'<p color:#999; font-size:14px; margin-bottom:10px">Here we are. Come to drink a coffee!</p>'+
					'</div>'+
					'</div>';
				var infowindow = new google.maps.InfoWindow({
					content: contentString
				});	
				var companyImage = new google.maps.MarkerImage('images/marker.png',
					new google.maps.Size(58,63),
					new google.maps.Point(0,0),
					new google.maps.Point(35,20)
				);
				var companyPos = new google.maps.LatLng(43.270441,6.640888);	
				var companyMarker = new google.maps.Marker({
					position: companyPos,
					map: map,
					icon: companyImage,               
					title:"Our Office",
					zIndex: 3
				});	
				google.maps.event.addListener(companyMarker, 'click', function() {
					infowindow.open(map,companyMarker);
				});
			} catch(e) {
				window.gm_authFailure();
			}
		}
		
		return false;
	
	}//End ContactMap