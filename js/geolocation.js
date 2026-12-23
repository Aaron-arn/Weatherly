export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new Error("La géolocalisation n'est pas disponible dans ce navigateur."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = Number(position.coords.latitude.toFixed(4));
        const longitude = Number(position.coords.longitude.toFixed(4));
        resolve({
          id: `geo-${latitude.toFixed(3)}-${longitude.toFixed(3)}`,
          name: "Ma position",
          admin1: "Position actuelle",
          country: "",
          countryCode: "",
          latitude,
          longitude,
          timezone: "auto"
        });
      },
      (error) => {
        let message = "Impossible de déterminer votre position.";
        if (error.code === 1) message = "L'accès à votre position a été refusé.";
        if (error.code === 2) message = "Votre position est actuellement indisponible.";
        if (error.code === 3) message = "La recherche de votre position a expiré.";
        reject(new Error(message));
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  });
}
