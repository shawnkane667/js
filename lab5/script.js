        //1 завдання
        let idleTimeout;

        function toggleLight() {
            const bulb = document.getElementById('bulb');
            const status = document.getElementById('bulb-status');
            const typeSelect = document.getElementById('bulb-select');
            const selectedTypeText = typeSelect.options[typeSelect.selectedIndex].text;

            bulb.classList.toggle('bulb-on');
            const isOn = bulb.classList.contains('bulb-on');

            if (isOn) {
                status.innerText = `Ввімкнено (${selectedTypeText})`;
                startIdleTimer();
            } else {
                status.innerText = "Вимкнено";
                clearTimeout(idleTimeout);
            }
        }

        function setBrightness() {
            const type = document.getElementById('bulb-select').value;
            const bulb = document.getElementById('bulb');

            if (type === 'energy') {
                alert("Енергозберігаючі лампочки не підтримують зміну яскравості!");
                return;
            }

            if (!bulb.classList.contains('bulb-on')) {
                alert("Спочатку ввімкніть лампочку!");
                return;
            }

            const val = prompt("Введіть яскравість (від 0.1 до 1):", "1");
            if (val !== null) {
                bulb.style.opacity = val;
                startIdleTimer();
            }
        }

        function startIdleTimer() {
            clearTimeout(idleTimeout);
            // автоматичне вимкнення
            idleTimeout = setTimeout(() => {
                const bulb = document.getElementById('bulb');
                if (bulb.classList.contains('bulb-on')) {
                    bulb.classList.remove('bulb-on');
                    document.getElementById('bulb-status').innerText = "Вимкнено (автоматично)";
                    alert("Лампочку вимкнено");
                }
            }, 300000); 
        }

        function resetBulb() {
            const bulb = document.getElementById('bulb');
            bulb.classList.remove('bulb-on');
            bulb.style.opacity = "1";
            document.getElementById('bulb-status').innerText = "Вимкнено";
            clearTimeout(idleTimeout);
        }

        //Світлофор 
        let trafficState = 0; 
        const lights = ['red-light', 'yellow-light', 'green-light'];
        
        function updateTrafficUI(stateName) {
            lights.forEach(id => document.getElementById(id).classList.remove('active'));
            if (stateName !== 'none') {
                document.getElementById(`${stateName}-light`).classList.add('active');
                document.getElementById('traffic-desc').innerText = stateName.toUpperCase(); 
            }
        }

        async function startTraffic() {
            while(true) {
                updateTrafficUI('red'); await new Promise(r => setTimeout(r, 5000)); 
                
                // Жовтий мигає 3 рази 
                for(let i=0; i<3; i++) {
                    updateTrafficUI('yellow'); await new Promise(r => setTimeout(r, 500));
                    updateTrafficUI('none'); await new Promise(r => setTimeout(r, 500));
                }
                
                updateTrafficUI('green'); await new Promise(r => setTimeout(r, 7000));
            }
        }

        function manualSwitch() {
            trafficState = (trafficState + 1) % 3;
            const states = ['red', 'yellow', 'green'];
            updateTrafficUI(states[trafficState]); 
        }

        //Час та таймерн
        setInterval(() => {
            const now = new Date(); 
            const h = String(now.getHours()).padStart(2, '0');
            const m = String(now.getMinutes()).padStart(2, '0');
            const s = String(now.getSeconds()).padStart(2, '0');
            document.getElementById('clock').innerHTML = `${h}:${m}:<span class="blink">${s}</span>`;
            
            // Таймер зворотного відліку 
            const target = document.getElementById('timer-input').value;
            if (target) {
                const diff = new Date(target) - now;
                if (diff > 0) {
                    document.getElementById('timer-display').innerText = `Залишилось: ${Math.floor(diff/1000)} сек`;
                } else {
                    document.getElementById('timer-display').innerText = "Час вийшов!";
                }
            }
        }, 1000);

        function calcBday() {
            const bday = new Date(document.getElementById('bday-input').value);
            const now = new Date();
            bday.setFullYear(now.getFullYear());
            if (bday < now) bday.setFullYear(now.getFullYear() + 1);
            
            const diff = bday - now; 
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            document.getElementById('bday-result').innerText = `До дня народження: ${days} днів`;
        }

        // магазин
        const catalog = new Map();           
        const orders = new Set();           
        const productChanges = new WeakMap(); 
        const featuredProducts = new WeakSet();

        function uiAddProduct() {
            const name = document.getElementById('prod-name').value;
            const price = Number(document.getElementById('prod-price').value);
            const stock = Number(document.getElementById('prod-stock').value);
            const id = String(Date.now());

            if (name && price >= 0) {
                const productObj = { name, price, stock };
                catalog.set(id, productObj);
                
                productChanges.set(productObj, [`Створено: ${new Date().toLocaleString()}`]);
                
                renderCatalog();
                clearInputs();
            }
        }

        function deleteProduct(id) {
            if (catalog.has(id)) {
                catalog.delete(id);
                renderCatalog();
            }
        }

        function updateProduct(id) {
            const item = catalog.get(id);
            if (!item) return;

            const newPrice = prompt("Введіть нову ціну:", item.price);
            const newStock = prompt("Введіть нову кількість:", item.stock);

            if (newPrice !== null && newStock !== null) {
                item.price = Number(newPrice);
                item.stock = Number(newStock);
                
                const history = productChanges.get(item) || [];
                history.push(`Оновлено: ${new Date().toLocaleString()} (Ціна: ${item.price}, Склад: ${item.stock})`);
                
                renderCatalog();
            }
        }

        function uiSearchProduct() {
            const query = document.getElementById('search-query').value.toLowerCase();
            const results = new Map();

            catalog.forEach((item, id) => {
                if (item.name.toLowerCase().includes(query)) {
                    results.set(id, item);
                }
            });

            renderCatalog(results);
        }

        function buyProduct(id) {
            const item = catalog.get(id);
            
            if (item && item.stock > 0) {
                item.stock--;
            
                const order = {
                    orderId: Date.now(),
                    productName: item.name,
                    date: new Date()
                };
                orders.add(order);
                
                console.log("Всього замовлень:", orders.size);
                renderCatalog();
            } else {
                alert("Товару немає в наявності!");
            }
        }

        function renderCatalog(dataToDisplay = catalog) {
            const list = document.getElementById('catalog-list');
            list.innerHTML = '';

            dataToDisplay.forEach((item, id) => {
                const historyCount = productChanges.has(item) ? productChanges.get(item).length : 0;
                
                list.innerHTML += `
                    <div class="product-item" style="border: 1px solid #ccc; margin: 10px; padding: 10px;">
                        <strong>ID: ${id}</strong><br>
                        Назва: ${item.name} | Ціна: ${item.price} грн | Склад: ${item.stock}<br>
                        <small>Змін зафіксовано: ${historyCount}</small><br>
                        <button onclick="buyProduct('${id}')">Купити</button>
                        <button onclick="updateProduct('${id}')">Редагувати</button>
                        <button onclick="deleteProduct('${id}')" style="color: red;">Видалити</button>
                    </div>
                `;
            });
        }

        function clearInputs() {
            document.getElementById('prod-name').value = '';
            document.getElementById('prod-price').value = '';
            document.getElementById('prod-stock').value = '';
        }