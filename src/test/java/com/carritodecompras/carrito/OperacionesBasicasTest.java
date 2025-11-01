package com.carritodecompras.carrito;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class OperacionesBasicasTest {


        @Test
        void testSuma() {
            double resultado = 100.5 + 49.5;
            assertEquals(150.0, resultado, "La suma debe ser 150.0");
        }

        @Test
        void testResta() {
            double resultado = 200 - 50;
            assertEquals(150, resultado, "La resta debe ser 150");
        }
    }
