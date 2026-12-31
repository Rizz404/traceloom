import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.FileDescriptor;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.io.PrintStream;
import java.lang.reflect.InvocationTargetException;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import javax.tools.Diagnostic;
import javax.tools.DiagnosticCollector;
import javax.tools.FileObject;
import javax.tools.ForwardingJavaFileManager;
import javax.tools.JavaCompiler;
import javax.tools.JavaFileManager;
import javax.tools.JavaFileObject;
import javax.tools.SimpleJavaFileObject;
import javax.tools.StandardJavaFileManager;
import javax.tools.ToolProvider;

/**
 * Compiles and runs many small programs in this one process. Reads the number of programs and then
 * each as a length and UTF-8 text. Writes for each a compile error, the output and an exception.
 */
public class Driver {
    static class Source extends SimpleJavaFileObject {
        final String code;

        Source(String code) {
            super(URI.create("string:///Main.java"), Kind.SOURCE);
            this.code = code;
        }

        @Override
        public CharSequence getCharContent(boolean ignored) {
            return code;
        }
    }

    static class Compiled extends SimpleJavaFileObject {
        final ByteArrayOutputStream bytes = new ByteArrayOutputStream();

        Compiled(String name) {
            super(URI.create("mem:///" + name.replace('.', '/') + ".class"), Kind.CLASS);
        }

        @Override
        public OutputStream openOutputStream() {
            return bytes;
        }
    }

    static class Files extends ForwardingJavaFileManager<StandardJavaFileManager> {
        final Map<String, Compiled> made = new HashMap<>();

        Files(StandardJavaFileManager manager) {
            super(manager);
        }

        @Override
        public JavaFileObject getJavaFileForOutput(JavaFileManager.Location l, String name, JavaFileObject.Kind k, FileObject from) {
            Compiled file = new Compiled(name);
            made.put(name, file);
            return file;
        }
    }

    static class Loader extends ClassLoader {
        final Map<String, Compiled> made;

        Loader(Map<String, Compiled> made) {
            this.made = made;
        }

        @Override
        protected Class<?> findClass(String name) throws ClassNotFoundException {
            Compiled file = made.get(name);
            if (file == null) throw new ClassNotFoundException(name);
            byte[] bytes = file.bytes.toByteArray();
            return defineClass(name, bytes, 0, bytes.length);
        }
    }

    static void write(DataOutputStream out, String text) throws IOException {
        byte[] bytes = text.getBytes(StandardCharsets.UTF_8);
        out.writeInt(bytes.length);
        out.write(bytes);
    }

    static String run(Map<String, Compiled> made) throws Exception {
        Loader loader = new Loader(made);
        for (String name : made.keySet()) {
            java.lang.reflect.Method main;
            Class<?> type = loader.loadClass(name);
            boolean takesArguments = true;
            try {
                main = type.getDeclaredMethod("main", String[].class);
            } catch (NoSuchMethodException e) {
                try {
                    main = type.getDeclaredMethod("main");
                    takesArguments = false;
                } catch (NoSuchMethodException none) {
                    continue;
                }
            }
            main.setAccessible(true);
            Object self = null;
            if (!java.lang.reflect.Modifier.isStatic(main.getModifiers())) {
                java.lang.reflect.Constructor<?> make = type.getDeclaredConstructor();
                make.setAccessible(true);
                self = make.newInstance();
            }
            try {
                if (takesArguments) main.invoke(self, (Object) new String[0]);
                else main.invoke(self);
            } catch (InvocationTargetException e) {
                return e.getCause().toString();
            }
            return "";
        }
        return "no main";
    }

    public static void main(String[] args) throws Exception {
        // Real Java writes 1,5 instead of 1.5 where that is the custom of the system.
        Locale.setDefault(Locale.US);
        DataInputStream in = new DataInputStream(System.in);
        DataOutputStream out = new DataOutputStream(new FileOutputStream(FileDescriptor.out));
        JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
        StandardJavaFileManager standard = compiler.getStandardFileManager(null, Locale.ENGLISH, StandardCharsets.UTF_8);
        int count = in.readInt();
        ByteArrayOutputStream results = new ByteArrayOutputStream();
        DataOutputStream to = new DataOutputStream(results);
        for (int i = 0; i < count; i++) {
            String code = new String(in.readNBytes(in.readInt()), StandardCharsets.UTF_8);
            Files files = new Files(standard);
            DiagnosticCollector<JavaFileObject> found = new DiagnosticCollector<>();
            boolean isFine = compiler.getTask(null, files, found, List.of("-proc:none", "-g", "-nowarn"), null, List.of(new Source(code))).call();
            StringBuilder errors = new StringBuilder();
            for (Diagnostic<?> d : found.getDiagnostics())
                if (d.getKind() == Diagnostic.Kind.ERROR) errors.append(d.getLineNumber()).append(": ").append(d.getMessage(Locale.ENGLISH)).append('\n');
            ByteArrayOutputStream printed = new ByteArrayOutputStream();
            String thrown = "";
            if (isFine) {
                System.setOut(new PrintStream(printed, true, StandardCharsets.UTF_8));
                thrown = run(files.made);
                System.out.flush();
            }
            write(to, errors.toString());
            write(to, printed.toString(StandardCharsets.UTF_8).replace("\r\n", "\n"));
            write(to, thrown);
        }
        out.write(results.toByteArray());
        out.flush();
    }
}
