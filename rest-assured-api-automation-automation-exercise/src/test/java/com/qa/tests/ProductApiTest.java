package com.qa.tests;

import com.qa.base.BaseTest;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;
import static org.hamcrest.Matchers.notNullValue;

public class ProductApiTest extends BaseTest {

    @Test(description = "Verify GET products list API")
    public void getProductsList() {

        given()
            .when()
                .get("/productsList")
            .then()
                .statusCode(200)
                .body("responseCode", equalTo(200))
                .body("products", notNullValue());
    }
}