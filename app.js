// Get attendance chart
const chartCanvas = document.getElementById("attendanceChart");

if (chartCanvas) {

    // Get attendance values from Flask
    const present = Number(chartCanvas.dataset.present) || 0;
    const absent = Number(chartCanvas.dataset.absent) || 0;

    // Create Doughnut Chart
    new Chart(chartCanvas, {

        type: "doughnut",

        data: {
            labels: ["Present", "Absent"],

            datasets: [{
                label: "Employee Attendance",

                data: [present, absent],

                backgroundColor: [
                    "#D5FF27",
                    "#FF5555"
                ],

                borderColor: [
                    "#0D0D12",
                    "#0D0D12"
                ],

                borderWidth: 4,

                hoverOffset: 10
            }]
        },

        options: {
            responsive: true,

            cutout: "65%",

            plugins: {
                legend: {
                    position: "bottom",

                    labels: {
                        color: "#FFFFFF",
                        padding: 20,
                        font: {
                            size: 14
                        }
                    }
                },

                title: {
                    display: true,
                    text: "Attendance Report",
                    color: "#D5FF27",
                    font: {
                        size: 18
                    }
                }
            }
        }
    });
}