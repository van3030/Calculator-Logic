// My Solution
        // add all the string to the calcValue  variable using calcNum function until  click some operator
        // then after click  operator all the string in calcValue will convert first to number then 
        // calculate {depends to what operator user click) and calculate it to calcValue 2 after convert to number
        console.log('testing');
        
        //HELPER FUNCTION
        
        function removingOverZeros(number) {
            let parseString = parseFloat(number);

            let parseFloatString = parseFloat(parseString.toFixed(8)).toString();

            return parseFloatString; 
        }
       
        let input = document.querySelector('.inputOutputDisplay');
        let buttons = document.querySelectorAll('button');
        let string = '';

        let arrBtn = Array.from(buttons);

        function calculator() {

            arrBtn.forEach((btn) => {
                    btn.addEventListener('click', (e) => {
                        if(e.target.innerHTML === '=') {
                            string = eval(string);
                            input.value = string;
                            console.log(string);
                        
                        }else if(e.target.innerHTML === 'AC') {
                            string = '';
                            input.value = 0;
                        
                        }else if(e.target.innerHTML === 'CE') {
                            input.value = 0;
                        
                        
                        }else if(e.target.innerHTML === 'del') {
                        string = input.value;
                        newString = '';
                        
                        newString = string.slice(0, -1);
                        string = newString;
                        input.value = string;
                        
                    }else if(e.target.innerHTML === '%') {
                        let result = 0;
                       
                        if(string) {
                           let stringNum = Number(string);
                            result = stringNum / 100;
                            string = removingOverZeros(result);

                            input.value = string;
                        
                        }else{
                            let operator = '';
                            let calc1 = '';
                            let calc2 = '';
                            let i = 0;

                            while(i <= string.length) {
                                let calcString = string[i];
                                 
                                if(calcString === '+' || calcString === '/' || calcString === '*' || calcString === '-') {
                                    operator = calcString;
                                
                                }else if(!operator) {
                                   calc1 = string;

                                }else{
                                   calc2 = string;
                                }
                                 i++
                            }

                            let num1 = Number(calc1);
                            let num2 = Number(calc2);

                            result = (num1 * num2) / 100;
                            let resultString = removingOverZeros(result);
                            result = resultString;

                            input.value = result;
                         
                        }
                    }else{
                        string += e.target.innerHTML;
                        input.value = string;
                        };

                    let inputValueLength = input.value.length;

                        if(inputValueLength > 12) {
                            input.style.fontSize = '20px';
                        
                        }else if(inputValueLength > 9) {
                            input.style.fontSize = '30px';
                        
                        }else{
                            input.style.fontSize = '45px';
                            };

                    
                    });
                });
         };
         calculator();


       /* let calcValue = '';
        let calcValue2 = '';
        let operator = '';
        
        function calcNum(num) {

            let display = document.querySelector('.inputOutputDisplay');
            let result = 0;

        if(num === '%') {
                let  num1 = Number(calcValue);
                let  num2 = Number(calcValue2);
                
                
            if(!operator && calcValue) {
                result = num1 / 100;
                
                let removeZeroResult = removingOverZeros(result);
                result = removeZeroResult;

            document.querySelector('.inputOutputDisplay').value = result;
                calcValue = result.toString();
                calcValue2 = '';
                operator = '';

                
                }else if(!calcValue) {
                    num = 0;
        
                
                }else if(calcValue && operator && calcValue2){
                    let result = ((num1 * num2) / 100);
                    let resultString = removingOverZeros(result);
                    calcValue2 = resultString;
                
                
                document.querySelector('.inputOutputDisplay').value = `${calcValue}${operator}${calcValue2}`;
                
                return;
                };
                
        
        }else if(num === '+' || num === '-' || num === '*' || num === '/') {
            
            operator = num;
             
        }else if(num === '=') {
            
                let num1 = Number(calcValue);
                let num2 = Number(calcValue2);    

                if(operator === '+') {
                    result = num1 + num2;
                
                }else if(operator === '-') {
                    result = num1 - num2;

                }else if(operator === '*') {
                    result = num1 * num2;
                
                }else if(operator === '/') {
                    if(num !== 0) {
                        result = num1 / num2;
                
                }else{
                        'error';
                    };
                
                };
                let removeZeroResult = removingOverZeros(result);
                let finalResult = Number(removeZeroResult);
            
                document.querySelector('.inputOutputDisplay').value = finalResult;
                calcValue = finalResult.toString();
                calcValue2 = '';
                operator = '';

            
        }else if(num === 'del') {
            
                let newString = '';
                let displayValue = '';

                if(calcValue && calcValue2 && operator) {
                    newString = calcValue2.slice(0, -1);
                    calcValue2 = newString;

                    displayValue = display.value;
                    
                if(displayValue.length === 0) {
                        displayValue.value = 0;
                    }
                    
                }else if(calcValue && operator) {
                    newString = operator.slice(0, -1);
                    operator = newString;
                    
                    if(displayValue.length === 0) {
                        displayValue.value = 0;
                    }
             
         }else{
                newString = calcValue.slice(0, -1); 
                calcValue = newString;

                displayValue = display.value;
                
                if(displayValue.length === 0) {
                    displayValue.value = 0;
                }


            }
                
                document.querySelector('.inputOutputDisplay').value = `${calcValue}${operator}${calcValue2}`;

         }else if(num === 'AC') {
                    calcValue = '';
                    calcValue2 = '';
                    operator = '';

                document.querySelector('.inputOutputDisplay').value = 
                    calcValue = ''
                    calcValue2 = '';
                    operator = '';

                    display.style.fontSize = '45px';
                    return;
                    
        }else if(num === 'CE') {
            document.querySelector('.inputOutputDisplay').value = '0';

            return;

        }else if(operator) {
                    calcValue2 += num;
                
                    
        }else{
                    calcValue += num;   
                
                }
                
             if(num !== '=') {
                    document.querySelector('.inputOutputDisplay').value = `${calcValue}${operator}${calcValue2}`;

                };

            let displayValueLength = display.value.length;

                if(displayValueLength > 12) {
                    display.style.fontSize = '20px';
                
                }else if(displayValueLength > 9) {
                    display.style.fontSize = '30px';
                
                }else{
                    display.style.fontSize = '45px';
                    }

                };


     function attachEventListener() {

        document.querySelector('#tuldok')
         .addEventListener('click', (event) => {
            calcNum('.');
            

        });

       document.querySelector('#percent')
         .addEventListener('click', (event) => {
            calcNum('%');
            

        });

     
         document.querySelector('#one')
         .addEventListener('click', (event) => {
            calcNum('1');
           
         });
        
         document.querySelector('#two')
            .addEventListener('click', (event) => {
           calcNum('2');
           

        });

         document.querySelector('#three')
            .addEventListener('click', (event) => {
            calcNum('3');
            

        });

          document.querySelector('#add')
            .addEventListener('click', (event) => {
            calcNum('+');
           
         });

          document.querySelector('#four')
         .addEventListener('click', (event) => {
            calcNum('4');
            

        });

         document.querySelector('#five')
         .addEventListener('click', (event) => {
            calcNum('5');
            

        });

         document.querySelector('#six')
         .addEventListener('click', (event) => {
            calcNum('6');
            

        });
         document.querySelector('#minus')
         .addEventListener('click', (event) => {
            calcNum('-');
            

        });
         document.querySelector('#seven')
         .addEventListener('click', (event) => {
            calcNum('7');
            

        });

         document.querySelector('#eight')
         .addEventListener('click', (event) => {
            calcNum('8');
            

        });

         document.querySelector('#nine')
         .addEventListener('click', (event) => {
            calcNum('9');
            

        });

         document.querySelector('#multiply')
         .addEventListener('click', (event) => {
            calcNum('*');
            

        });

         document.querySelector('#zero')
         .addEventListener('click', (event) => {
            calcNum('0');
            

        });


         document.querySelector('#delete')
         .addEventListener('click', (event) => {
            calcNum('del');
            

        });

         document.querySelector('#AC')
         .addEventListener('click', (event) => {
            calcNum('AC');
            

        });

        document.querySelector('#plus')
         .addEventListener('click', (event) => {
            calcNum('=');
            

        });

          document.querySelector('#divide')
            .addEventListener('click', (event) => {
           calcNum('/');
           

        });
        
        document.querySelector('#CE')
        .addEventListener('click', () => {
            calcNum('CE');
            console.log('testing');

        });

         };
         
         attachEventListener();*/
         
   

