const weightCtx = document.getElementById('weightChart').getContext('2d');
       const weightChart = new Chart(weightCtx, {
           type: 'line', // Или другой тип графика
           data: {
               labels: [], // Метки времени
               datasets: [{
                   label: 'Вес',
                   data: [], // Данные веса
                   borderColor: 'rgb(255, 99, 132)',
                   tension: 0.1
               }]
           },
           options: {
               scales: {
                   y: {
                       beginAtZero: true
                   }
               }
           }
       });
       // Аналогично для температуры и влажности
