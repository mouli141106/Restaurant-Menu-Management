
# ---------- Stage 1: Build the application ----------
FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /app

# Copy pom.xml first
COPY pom.xml .

# Download dependencies
RUN mvn dependency:go-offline -B

# Copy source code
COPY src ./src

# Build Spring Boot application
RUN mvn clean package -DskipTests -B

# ---------- Stage 2: Run the application ----------
FROM eclipse-temurin:21

WORKDIR /app

# Copy the generated JAR file
COPY --from=build /app/target/*.jar app.jar

# Render uses the PORT environment variable
EXPOSE 8080

# Start the application
CMD ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]
