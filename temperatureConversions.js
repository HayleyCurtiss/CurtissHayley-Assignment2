/*    CIS 2336 Fall 2025 Assignment 2

      Celsius <-> Farenheit Coverter
      Author: Hayley Curtiss
      Date: 7/22/2026

      Filename: temperatureConversions.js
 */

      /* Fahrenhiet to Celsius */
      function fahrenheitToCelsius(fahtemp) {
            return (fahtemp - 32) * (5/9);
      }

      /* Celsius to Fahrenheit */

      function celsiusToFahrenheit(celtemp) {
            return (celtemp * (9/5)) + 32;
      }

      /* calls */

      console.log( fahrenheitToCelsius(32) );
      console.log( fahrenheitToCelsius(212) );
      console.log( celsiusToFahrenheit(0) );
      console.log( celsiusToFahrenheit(100) );


      

