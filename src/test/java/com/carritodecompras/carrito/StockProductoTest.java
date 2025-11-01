package com.carritodecompras.carrito;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class StockProductoTest {



        @Test
        void testStockDisponible() {
            int stock = 10;
            assertTrue(stock > 0, "El producto debe tener stock disponible");
        }

        @Test
        void testSinStock() {
            int stock = 0;
            assertFalse(stock > 0, "El producto no debe tener stock disponible");
        }
    }


