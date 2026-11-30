package io.github.adriano.agrosoilapi.config;

import io.github.adriano.agrosoilapi.security.JwtAuthenticationFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(securedEnabled = true, jsr250Enabled = true)
public class SecurityConfiguration {

    private final JwtAuthenticationFilter jwtFilter;

    public SecurityConfiguration(JwtAuthenticationFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        return http
                .cors(cors -> {})
                .csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                )
                .authorizeHttpRequests(authorize -> {

                    // ROTAS PÚBLICAS
                    authorize.requestMatchers("/auth/**").permitAll();
                    authorize.requestMatchers("/recuperacao/**").permitAll();
                    authorize.requestMatchers(HttpMethod.POST, "/usuario/**").permitAll();
                    authorize.requestMatchers("/amostra/exportar/pdf").permitAll();

                    // ROTAS COORDENADOR
                    authorize.requestMatchers(HttpMethod.GET, "/usuario/**").hasRole("COORDENADOR");
                    authorize.requestMatchers(HttpMethod.PUT, "/usuario/**").hasRole("COORDENADOR");
                    authorize.requestMatchers(HttpMethod.DELETE, "/usuario/**").hasRole("COORDENADOR");

                    authorize.requestMatchers(HttpMethod.GET, "/coleta/**").hasAnyRole("COORDENADOR", "BOLSISTA");
                    authorize.requestMatchers(HttpMethod.POST, "/coleta/**").hasRole("COORDENADOR");
                    authorize.requestMatchers(HttpMethod.PUT, "/coleta/**").hasRole("COORDENADOR");
                    authorize.requestMatchers(HttpMethod.DELETE, "/coleta/**").hasRole("COORDENADOR");
                    authorize.requestMatchers(HttpMethod.GET, "/login/{login}/**").hasRole("COORDENADOR");

                    //  ROTAS AMOSTRA
                    authorize.requestMatchers("/amostra/**").hasAnyRole("COORDENADOR", "BOLSISTA");

                    //  QUALQUER OUTRA REQUISIÇÃO PRECISA DE AUTENTICAÇÃO
                    authorize.anyRequest().authenticated();
                })
                .addFilterBefore(jwtFilter,
                        org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter.class)
                .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder(10);
    }
}