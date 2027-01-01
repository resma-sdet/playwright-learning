package com.qa.base;
import io.restassured.parsing.Parser;
import com.qa.config.ConfigReader;
import io.restassured.RestAssured;
import io.restassured.specification.RequestSpecification;
import org.testng.annotations.BeforeClass;

public class BaseTest {

    @BeforeClass(alwaysRun = true)
public void setUpApi() {

    RestAssured.baseURI = ConfigReader.get("base.url");

    RestAssured.basePath = ConfigReader.get("api.path");

    RestAssured.registerParser("text/html", Parser.JSON);
}

    protected RequestSpecification request() {

        return RestAssured.given()
                .header("Accept", "application/json");
    }
}
