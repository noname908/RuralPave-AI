$(document).ready(function () {
  
  $(document).ready(function () {
    $('#ADT').change(function () {
        localStorage.setItem("ADT", document.getElementById("ADT").value);
    });
  });

  $(document).ready(function () {
    $('#AGE').change(function () {
      localStorage.setItem("AGE", document.getElementById("AGE").value);
    });
  });

  $(document).ready(function () {
    $('#AVG_TEMP').change(function () {
      localStorage.setItem("AVG_TEMP", document.getElementById("AVG_TEMP").value);
    });
  });

  $(document).ready(function () {
    $('#MAX_TEMP').change(function () {
      localStorage.setItem("MAX_TEMP", document.getElementById("MAX_TEMP").value);
    });
  });

  $(document).ready(function () {
    $('#RAIN').change(function () {
      localStorage.setItem("RAIN", document.getElementById("RAIN").value);
    });
  });

  $(document).ready(function () {
    $('#FC').change(function () {
      localStorage.setItem("FC", document.getElementById("FC").value);
    });
  });

  $(document).ready(function () {
    $('#MODEL').change(function () {
      localStorage.setItem("MODEL", document.getElementById("MODEL").value);
    });
  });

  $(document).ready(function () {
    $('#OUTPUT').change(function () {
      localStorage.setItem("OUTPUT", document.getElementById("OUTPUT").value);
    });
  });

  // // EXP_FAM_CONTRIB
  //   document.getElementById("EXP_FAM_CONTRIB").value = data[index]["EXP_FAM_CONTRIB"]

  //   $(document).ready(function () {
  //     $('#EXP_FAM_CONTRIB').change(function () {
  //         modified_data[index]["EXP_FAM_CONTRIB"] = document.getElementById("EXP_FAM_CONTRIB").value
  //     });
  //   });

    
    $('#button_proceed').click(function () {

      // localStorage.clear();

      // Model Selection
      var model = document.getElementById("MODEL").value
      if(model == 1){
        document.getElementById("pred_model").textContent = "Model 1 "
      }
      else if(model == 2){
        document.getElementById("pred_model").textContent = "Model 2 "
      }
      else if(model == 3){
        document.getElementById("pred_model").textContent = "XGBOOST 1 " 
      }
      else if(model == 4){
        document.getElementById("pred_model").textContent = "XGBOOST 2 "
      }

      // Output Selection

      var output = document.getElementById("OUTPUT").value
      if(output == 1){
        document.getElementById("pred_var").textContent = "Alligator Index"
        document.getElementById("explanation").textContent = "The Alligator Index is utilized in pavement management to evaluate the extent and seriousness of alligator cracking, also called fatigue cracking. Alligator cracking is identifiable by a pattern of interconnected cracks resembling an alligator's skin, and it commonly indicates structural failure of the pavement due to repetitive traffic loading. Values for the alligator index typically range from 0 to 100."
      }
      else if(output == 2){
        document.getElementById("pred_var").textContent = "Composite Index"
        document.getElementById("explanation").textContent = "The Composite Index is a comprehensive measure consolidating various indicators or indices into a single value. In transportation and pavement management, it is utilized to offer a holistic evaluation of road or pavement conditions by amalgamating factors such as roughness, cracking, and rutting. Composite index makes it easier to interpret and make decisions. Values for the alligator index typically range from 0 to 100."
      }
      else if(output == 3){
        document.getElementById("pred_var").textContent = "International Roughness Index"
        document.getElementById("explanation").textContent = "The International Roughness Index (IRI) is one of the most widely used indexes in pavement management system for pavement condition evaluation and quality assurance. IRI represents the deviation of the pavement surface from the leveled plan that affects vehicle movement and ride quality. Technically, IRI is the cumulative vertical displacement of an axle from a reference quarter-car divided by the distance traveled over the pavement profile at a standard speed of 80 km/h (50 mi/h)."
      }
      else if(output == 4){
        document.getElementById("pred_var").textContent = "Random Index"
        document.getElementById("explanation").textContent = "The Random Index in pavement management is a statistical tool utilized for analyzing the spatial distribution of road surface distresses like cracks, potholes, and rutting. By quantifying the level of randomness or clustering in distress patterns, valuable insights into variability of pavement conditions can be obtained. Typically, it is expressed as a coefficient or percentage representing the irregularities in the distribution of pavement conditions."
      }
      else if(output == 5){
        document.getElementById("pred_var").textContent = "Rutt Index"
        document.getElementById("explanation").textContent = "The Rutting Index is a metric used to evaluate the severity and extent of ruts or grooves that develop in the wheel paths of a pavement surface. Ruts are permanent longitudinal depressions that form in the wheel paths of a flexible asphalt road surface due to traffic flow. These depressions accumulate gradually: each time a heavy vehicle passes, it causes a small but permanent deformation or consolidation in the surface."
      }

      var modelfile = "Model" + document.getElementById("MODEL").value + "_" + document.getElementById("pred_var").textContent + ".joblib"

      console.log(modelfile)

      const payload = []
      payload.push(modelfile)
      if(document.getElementById("MODEL").value == 2){
        if(!document.getElementById("ADT").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("ADT")))
        }
        
        if(!document.getElementById("AGE").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("AGE")))
        }

        if(!document.getElementById("MAX_TEMP").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("MAX_TEMP")))
        }

        if(!document.getElementById("RAIN").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("RAIN")))
        }

        if(!document.getElementById("FC").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("FC")))
        }
      }
      else if(document.getElementById("MODEL").value == 3){
        if(!document.getElementById("AGE").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("AGE")))
        }
      }
      else{
        if(!document.getElementById("ADT").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("ADT")))
        }
        
        if(!document.getElementById("AGE").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("AGE")))
        }
      }

      console.log("payload", payload)

      // localStorage.clear();
      
            $.ajax({ 
                url: 'http://127.0.0.1:8000/', 
                type: 'POST', 
                contentType: 'application/json',
                data: JSON.stringify(payload), 
                success: function(response) { 
                    console.log("response returned", response)
                    document.getElementById("prediction_label").textContent = String(Number(response).toFixed(2)); 
                }, 
                error: function(error) { 
                    console.log("some error", error); 
            }
        });
    });
});

 