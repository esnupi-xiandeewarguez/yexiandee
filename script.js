function printSummary() {
            let name = document.getElementById("fname").value;
            let id = document.getElementById("idnum").value;
            let service = document.getElementById("service").value;
            let sessions = document.getElementById("sessions").value;
            let custType = document.getElementById("customerType").value;

            let subtotal = calculateSubtotal(service, sessions);
            let discount = calculateDiscount(subtotal, custType);
            let total = subtotal - discount;

            document.getElementById("output").innerHTML = `
                <h2>Appointment Summary</h2>
                <p><b>Name:</b> ${name}</p>
                <p><b>ID Number:</b> ${id}</p>
                <p><b>Service:</b> ${service}</p>
                <p><b>Sessions:</b> ${sessions}</p>
                <p><b>Customer Type:</b> ${custType}</p>
                <p><b>Subtotal:</b> PHP ${subtotal}</p>
                <p><b>Discount:</b> PHP ${discount}</p>
                <p><b>Total:</b> PHP ${total}</p>
            `;

            return false; //this will prevent the page to reload
        }

        function calculateSubtotal(service, sessions) {
            let price;

            switch(service) {
                case "Dental Check-up":
                    price = 850;
                    break;
                case "Eye Check-up":
                    price = 900;
                    break;
                case "Physical Exam":
                    price = 800;
                    break;
                default:
                    return "Service not found";
            }

            return price * sessions;
        }

        function calculateDiscount(total, custType) {
            if (custType === "PWD/Senior") {
                return total * 0.15;
            } else {
                return 0;
            }
        }