package app;

import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class OlaController {

    @GetMapping("/ola")
    public Map<String, String> ola() {
        return Map.of("mensagem", "Ola, mundo!", "status", "ok");
    }
}
