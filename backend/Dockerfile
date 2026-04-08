# ── Stage 1: Build ────────────────────────────────────────
FROM eclipse-temurin:17-jdk-alpine AS build
WORKDIR /app

# Copy Maven wrapper and pom.xml first (layer caching)
COPY .mvn/ .mvn/
COPY pom.xml ./

# Download dependencies (cached if pom.xml unchanged)
RUN chmod +x ./mvnw 2>/dev/null || true
COPY mvnw ./
RUN apk add --no-cache bash && \
    ./mvnw dependency:go-offline -B 2>/dev/null || mvn dependency:go-offline -B

# Copy source and build
COPY src ./src
RUN ./mvnw package -DskipTests -B 2>/dev/null || mvn package -DskipTests -B

# ── Stage 2: Runtime ──────────────────────────────────────
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app

# Security: run as non-root user
RUN addgroup -S aurawell && adduser -S aurawell -G aurawell
USER aurawell

# Copy the built JAR
COPY --from=build /app/target/*.jar app.jar

# Expose port (Railway sets PORT env var)
EXPOSE 8080

# Start the application
ENTRYPOINT ["java", \
  "-XX:+UseContainerSupport", \
  "-XX:MaxRAMPercentage=75.0", \
  "-Djava.security.egd=file:/dev/./urandom", \
  "-jar", "app.jar"]
