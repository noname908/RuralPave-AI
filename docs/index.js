function predictBooster(model, features) {
  let total = model.base_score;
  for (let t = 0; t < model.trees.length; t++) {
    const tree = model.trees[t];
    let node = 0;
    while (tree.left[node] !== -1) {
      const value = features[tree.index[node]];
      if (value === undefined || value === null || Number.isNaN(value)) {
        node = tree.missing_left[node] ? tree.left[node] : tree.right[node];
      } else if (value < tree.cond[node]) {
        node = tree.left[node];
      } else {
        node = tree.right[node];
      }
    }
    total += tree.leaf[node];
  }
  return total;
}

const loadedModels = {};

function loadModel(url) {
  if (!loadedModels[url]) {
    loadedModels[url] = fetch(url).then(function (response) {
      if (!response.ok) {
        throw new Error("Could not load " + url);
      }
      return response.json();
    });
  }
  return loadedModels[url];
}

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

  // $(document).ready(function () {
  //   $('#AVG_TEMP').change(function () {
  //     localStorage.setItem("AVG_TEMP", document.getElementById("AVG_TEMP").value);
  //   });
  // });

  // $(document).ready(function () {
  //   $('#MAX_TEMP').change(function () {
  //     localStorage.setItem("MAX_TEMP", document.getElementById("MAX_TEMP").value);
  //   });
  // });

  // $(document).ready(function () {
  //   $('#RAIN').change(function () {
  //     localStorage.setItem("RAIN", document.getElementById("RAIN").value);
  //   });
  // });

  // $(document).ready(function () {
  //   $('#FC').change(function () {
  //     localStorage.setItem("FC", document.getElementById("FC").value);
  //   });
  // });

  // $(document).ready(function () {
  //   $('#MODEL').change(function () {
  //     localStorage.setItem("MODEL", document.getElementById("MODEL").value);
  //   });
  // });

  // $(document).ready(function () {
  //   $('#OUTPUT').change(function () {
  //     localStorage.setItem("OUTPUT", document.getElementById("OUTPUT").value);
  //   });
  // });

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
      // var model = document.getElementById("MODEL").value
      // if(model == 1){
      //   document.getElementById("pred_model").textContent = "Model 1 "
      // }
      // else if(model == 2){
      //   document.getElementById("pred_model").textContent = "Model 2 "
      // }
      // else if(model == 3){
      //   document.getElementById("pred_model").textContent = "XGBOOST 1 " 
      // }
      // else if(model == 4){
      //   document.getElementById("pred_model").textContent = "XGBOOST 2 "
      // }

      // Output Selection

      
      document.getElementById("pred_var_pci").textContent = "Pavement Condition Index (PCI)"
      document.getElementById("explanation_pci").textContent = "The Pavement Conditions Index (PCI) provides a snapshot of the pavement health of a road. The PCI is based on a scale from 0 to 100, where: 100 represents a pavement in excellent condition with no visible distress and 0 indicates a pavement in failed condition with severe deterioration."
      document.getElementById("pred_var_iri").textContent = "International Roughness Index (IRI)"
      document.getElementById("explanation_iri").textContent = "The International Roughness Index (IRI) is one of the most widely used indexes in pavement management system for pavement condition evaluation and quality assurance. IRI represents the deviation of the pavement surface from the leveled plan that affects vehicle movement and ride quality. Technically, IRI is the cumulative vertical displacement of an axle from a reference quarter-car divided by the distance traveled over the pavement profile at a standard speed of 80 km/h (50 mi/h)."
      document.getElementById("pred_var_rsl").textContent = "Remaining Service Life (RSL)"
      document.getElementById("explanation_rsl").textContent = "Remaining Service Life (RSL) refers to the estimated time (typically expressed in years) that a pavement structure can continue to perform its intended function under current or projected traffic and environmental conditions before requiring significant rehabilitation or reconstruction."
      
      var modelfile1 = "Model" + document.getElementById("MODEL").value + "_" + "PCI.joblib"
      var modelfile2 = "Model" + document.getElementById("MODEL").value + "_" + "IRI.joblib"

      console.log(modelfile1)
      console.log(modelfile2)

      const payload = []
      payload.push(document.getElementById("MODEL").value)
      payload.push(modelfile1)
      payload.push(modelfile2)
      
      if(document.getElementById("MODEL").value == 1){
        if(!document.getElementById("AGE").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("AGE")))
        }
        if(!document.getElementById("ADT").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("ADT")))
        }

        // if(!document.getElementById("MAX_TEMP").value){
        //   payload.push(0)  
        // }
        // else{
        //   payload.push(parseInt(localStorage.getItem("MAX_TEMP")))
        // }

        // if(!document.getElementById("RAIN").value){
        //   payload.push(0)  
        // }
        // else{
        //   payload.push(parseInt(localStorage.getItem("RAIN")))
        // }

        // if(!document.getElementById("FC").value){
        //   payload.push(0)  
        // }
        // else{
        //   payload.push(parseInt(localStorage.getItem("FC")))
        // }
      }
      // else if(document.getElementById("MODEL").value == 3){
      //   if(!document.getElementById("AGE").value){
      //     payload.push(0)  
      //   }
      //   else{
      //     payload.push(parseInt(localStorage.getItem("AGE")))
      //   }
      // }
      else{
        if(!document.getElementById("AGE").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("AGE")))
        }
        if(!document.getElementById("ADT").value){
          payload.push(0)  
        }
        else{
          payload.push(parseInt(localStorage.getItem("ADT")))
        }
      } 

      console.log("payload", payload)

      const modelId = document.getElementById("MODEL").value;
      if (modelId !== "1" && modelId !== "2") {
        document.getElementById("prediction_label_pci").textContent = "Select a model";
        document.getElementById("prediction_label_iri").textContent = "";
        document.getElementById("prediction_label_rsl").textContent = "";
        return;
      }

      const features = modelId === "1" ? [payload[3]] : payload.slice(3);
      Promise.all([
        loadModel("models/Model" + modelId + "_PCI.json"),
        loadModel("models/Model" + modelId + "_IRI.json")
      ]).then(function (models) {
        const pci = predictBooster(models[0], features);
        const iri = predictBooster(models[1], features);
        document.getElementById("prediction_label_pci").textContent = String(Number(pci).toFixed(2)) + "";
        document.getElementById("prediction_label_iri").textContent = String(Number(iri).toFixed(2)) + " in./mile";
        document.getElementById("prediction_label_rsl").textContent = String((Number(pci) / 95 * 16).toFixed(2)) + " year(s)";
      }).catch(function (error) {
        console.log("some error", error);
        document.getElementById("prediction_label_pci").textContent = "Prediction failed";
      });
    });
});