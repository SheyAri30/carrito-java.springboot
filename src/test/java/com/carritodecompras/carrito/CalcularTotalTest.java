package com.carritodecompras.carrito;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class CalcularTotalTest {


        @Test
        void testCalculoTotal() {
            double precio1 = 1200.50;
            double precio2 = 299.50;
            double totalEsperado = 1500.00;

            double total = precio1 + precio2;

            assertEquals(totalEsperado, total, 0.01, "El total debe ser Q1500.00");
        }
    }

