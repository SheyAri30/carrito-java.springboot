package com.carritodecompras.carrito;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class ProductoServiceTest {


        @Test
        void pruebaSumaPrecios() {
            double precio1 = 100.0;
            double precio2 = 50.0;
            double total = precio1 + precio2;

            assertEquals(150.0, total);
        }
    }

