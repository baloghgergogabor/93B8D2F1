 fetch('adat.json')
      .then(response => response.json())
      .then(data => 
      {
        for (let i = 0; i < data.length; i++) {
           console.log(data.id);
        }     
      })
      .catch(error => console.error("Hibar történt:", error))
