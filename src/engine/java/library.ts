import { type ClassNode, type MethodNode, parseLibrary, type TypeNode, type TypeParameter } from "./parse";
import { type Access, ArrayType, ClassInfo, ClassType, core, type MethodInfo, objectType, prims, type Type, TypeVar, VOID, Wildcard } from "./types";

/**
 * The part of the Java library that programs can use, written as Java declarations. natives.ts holds
 * the code. A method is found by `Owner.name(erased parameters)` or `Owner.name`.
 */
const sources: Record<string, string> = {
  "java.lang": `
class Object { Object(); boolean equals(Object o); int hashCode(); String toString(); final Class<?> getClass(); }
final class Class<T> { String getSimpleName(); String getName(); }
interface CharSequence { int length(); char charAt(int i); default boolean isEmpty(); CharSequence subSequence(int from, int to); default IntStream chars(); }
interface Comparable<T> { int compareTo(T o); }
interface Iterable<T> { Iterator<T> iterator(); default void forEach(Consumer<? super T> action); }
interface Runnable { void run(); }
final class String implements Comparable<String>, CharSequence {
  static final Comparator<String> CASE_INSENSITIVE_ORDER;
  String(); String(String s); String(char[] a); String(char[] a, int from, int count); String(StringBuilder b);
  int length(); char charAt(int i); boolean isEmpty(); boolean isBlank(); int codePointAt(int i);
  String substring(int from); String substring(int from, int to); CharSequence subSequence(int from, int to);
  int indexOf(int c); int indexOf(int c, int from); int indexOf(String s); int indexOf(String s, int from);
  int lastIndexOf(int c); int lastIndexOf(int c, int from); int lastIndexOf(String s); int lastIndexOf(String s, int from);
  boolean contains(CharSequence s); boolean startsWith(String s); boolean startsWith(String s, int from); boolean endsWith(String s);
  boolean equalsIgnoreCase(String s); int compareTo(String s); int compareToIgnoreCase(String s); boolean contentEquals(CharSequence s);
  String toUpperCase(); String toLowerCase(); String trim(); String strip(); String stripLeading(); String stripTrailing();
  String replace(char a, char b); String replace(CharSequence a, CharSequence b); String replaceAll(String a, String b); String replaceFirst(String a, String b);
  boolean matches(String regex); String[] split(String regex); String[] split(String regex, int limit);
  String concat(String s); String repeat(int n); char[] toCharArray(); IntStream chars(); Stream<String> lines(); String intern();
  String formatted(Object... args);
  static String valueOf(Object o); static String valueOf(char[] a); static String valueOf(boolean v); static String valueOf(char v);
  static String valueOf(int v); static String valueOf(long v); static String valueOf(float v); static String valueOf(double v);
  static String copyValueOf(char[] a); static String format(String f, Object... args);
  static String join(CharSequence by, CharSequence... parts); static String join(CharSequence by, Iterable<? extends CharSequence> parts);
}
final class StringBuilder implements Comparable<StringBuilder>, CharSequence {
  StringBuilder(); StringBuilder(int size); StringBuilder(String s); StringBuilder(CharSequence s);
  StringBuilder append(Object o); StringBuilder append(String s); StringBuilder append(CharSequence s); StringBuilder append(CharSequence s, int from, int to);
  StringBuilder append(char[] a); StringBuilder append(boolean v); StringBuilder append(char v); StringBuilder append(int v);
  StringBuilder append(long v); StringBuilder append(float v); StringBuilder append(double v);
  StringBuilder insert(int i, Object o); StringBuilder insert(int i, String s); StringBuilder insert(int i, char[] a); StringBuilder insert(int i, boolean v);
  StringBuilder insert(int i, char v); StringBuilder insert(int i, int v); StringBuilder insert(int i, long v); StringBuilder insert(int i, double v);
  StringBuilder reverse(); StringBuilder deleteCharAt(int i); StringBuilder delete(int from, int to); StringBuilder replace(int from, int to, String s);
  void setCharAt(int i, char c); void setLength(int n); int length(); char charAt(int i); int indexOf(String s); int indexOf(String s, int from);
  int lastIndexOf(String s); String substring(int from); String substring(int from, int to); CharSequence subSequence(int from, int to);
  int compareTo(StringBuilder b); int capacity();
}
abstract class Number { int intValue(); long longValue(); float floatValue(); double doubleValue(); short shortValue(); byte byteValue(); }
final class Integer extends Number implements Comparable<Integer> {
  static final int MAX_VALUE; static final int MIN_VALUE; static final int SIZE; static final int BYTES;
  static Integer valueOf(int v); static Integer valueOf(String s); static Integer valueOf(String s, int radix);
  static int parseInt(String s); static int parseInt(String s, int radix);
  static String toString(int v); static String toString(int v, int radix); static String toBinaryString(int v); static String toHexString(int v); static String toOctalString(int v);
  static int compare(int a, int b); static int max(int a, int b); static int min(int a, int b); static int sum(int a, int b); static int signum(int v);
  static int bitCount(int v); static int reverse(int v); static int highestOneBit(int v); static int lowestOneBit(int v);
  static int numberOfLeadingZeros(int v); static int numberOfTrailingZeros(int v); static int hashCode(int v);
  static int divideUnsigned(int a, int b); static int remainderUnsigned(int a, int b); static int rotateLeft(int v, int n); static int rotateRight(int v, int n);
  int compareTo(Integer o);
}
final class Long extends Number implements Comparable<Long> {
  static final long MAX_VALUE; static final long MIN_VALUE; static final int SIZE; static final int BYTES;
  static Long valueOf(long v); static Long valueOf(String s); static long parseLong(String s); static long parseLong(String s, int radix);
  static String toString(long v); static String toString(long v, int radix); static String toBinaryString(long v); static String toHexString(long v);
  static int compare(long a, long b); static long max(long a, long b); static long min(long a, long b); static long sum(long a, long b); static int signum(long v);
  static int bitCount(long v); static int numberOfTrailingZeros(long v); static int numberOfLeadingZeros(long v); static int hashCode(long v); int compareTo(Long o);
}
final class Double extends Number implements Comparable<Double> {
  static final double MAX_VALUE; static final double MIN_VALUE; static final double POSITIVE_INFINITY; static final double NEGATIVE_INFINITY; static final double NaN;
  static Double valueOf(double v); static Double valueOf(String s); static double parseDouble(String s); static String toString(double v);
  static int compare(double a, double b); static double max(double a, double b); static double min(double a, double b); static double sum(double a, double b);
  static boolean isNaN(double v); static boolean isInfinite(double v); static boolean isFinite(double v); boolean isNaN(); boolean isInfinite();
  static int hashCode(double v); static long doubleToLongBits(double v); int compareTo(Double o);
}
final class Float extends Number implements Comparable<Float> {
  static final float MAX_VALUE; static final float MIN_VALUE; static final float POSITIVE_INFINITY; static final float NEGATIVE_INFINITY; static final float NaN;
  static Float valueOf(float v); static float parseFloat(String s); static String toString(float v); static int compare(float a, float b);
  static float max(float a, float b); static float min(float a, float b); static float sum(float a, float b); static boolean isNaN(float v); int compareTo(Float o);
}
final class Short extends Number implements Comparable<Short> {
  static final short MAX_VALUE; static final short MIN_VALUE; static Short valueOf(short v); static short parseShort(String s); static int compare(short a, short b); static String toString(short v); int compareTo(Short o);
}
final class Byte extends Number implements Comparable<Byte> {
  static final byte MAX_VALUE; static final byte MIN_VALUE; static Byte valueOf(byte v); static byte parseByte(String s); static int compare(byte a, byte b); static String toString(byte v); int compareTo(Byte o);
}
final class Boolean implements Comparable<Boolean> {
  static final Boolean TRUE; static final Boolean FALSE; static Boolean valueOf(boolean v); static Boolean valueOf(String s); static boolean parseBoolean(String s); static String toString(boolean v);
  static int compare(boolean a, boolean b); static boolean logicalAnd(boolean a, boolean b); static boolean logicalOr(boolean a, boolean b); static boolean logicalXor(boolean a, boolean b);
  static int hashCode(boolean v); boolean booleanValue(); int compareTo(Boolean o);
}
final class Character implements Comparable<Character> {
  static final char MAX_VALUE; static final char MIN_VALUE; static Character valueOf(char c); static String toString(char c); static int compare(char a, char b); static int hashCode(char c);
  static boolean isDigit(char c); static boolean isLetter(char c); static boolean isLetterOrDigit(char c); static boolean isAlphabetic(int c); static boolean isUpperCase(char c); static boolean isLowerCase(char c);
  static boolean isWhitespace(char c); static boolean isDigit(int c); static boolean isLetter(int c); static boolean isLetterOrDigit(int c); static boolean isUpperCase(int c); static boolean isLowerCase(int c); static boolean isWhitespace(int c);
  static char toUpperCase(char c); static char toLowerCase(char c); static int toUpperCase(int c); static int toLowerCase(int c); static int getNumericValue(char c); static int getNumericValue(int c);
  static int digit(char c, int radix); static char forDigit(int d, int radix); char charValue(); int compareTo(Character o);
}
final class Math {
  static final double PI; static final double E;
  static int abs(int v); static long abs(long v); static float abs(float v); static double abs(double v);
  static int max(int a, int b); static long max(long a, long b); static float max(float a, float b); static double max(double a, double b);
  static int min(int a, int b); static long min(long a, long b); static float min(float a, float b); static double min(double a, double b);
  static double sqrt(double v); static double cbrt(double v); static double pow(double a, double b); static double exp(double v); static double log(double v); static double log10(double v); static double hypot(double a, double b);
  static double floor(double v); static double ceil(double v); static double rint(double v); static long round(double v); static int round(float v); static double signum(double v); static float signum(float v);
  static double sin(double v); static double cos(double v); static double tan(double v); static double asin(double v); static double acos(double v); static double atan(double v); static double atan2(double y, double x);
  static double toRadians(double v); static double toDegrees(double v); static double random();
  static int floorMod(int a, int b); static int floorMod(long a, int b); static long floorMod(long a, long b); static int floorDiv(int a, int b); static long floorDiv(long a, int b); static long floorDiv(long a, long b);
  static int ceilDiv(int a, int b); static int clamp(long v, int low, int high); static double clamp(double v, double low, double high);
  static int addExact(int a, int b); static long addExact(long a, long b); static int subtractExact(int a, int b); static long subtractExact(long a, long b); static int multiplyExact(int a, int b); static long multiplyExact(long a, long b);
  static int negateExact(int v); static int incrementExact(int v); static int decrementExact(int v); static int toIntExact(long v);
}
final class System { static final PrintStream out; static void arraycopy(Object from, int start, Object to, int at, int count); static int identityHashCode(Object o); static String lineSeparator(); static long currentTimeMillis(); static long nanoTime(); }
final class PrintStream {
  void println(); void println(boolean v); void println(char v); void println(int v); void println(long v); void println(float v); void println(double v); void println(char[] v); void println(String v); void println(Object v);
  void print(boolean v); void print(char v); void print(int v); void print(long v); void print(float v); void print(double v); void print(char[] v); void print(String v); void print(Object v);
  PrintStream printf(String f, Object... args); PrintStream format(String f, Object... args);
}
final class IO { static void println(); static void println(Object v); static void print(Object v); }
abstract class Enum<E> implements Comparable<E> { final String name(); final int ordinal(); final int compareTo(E o); }
abstract class Record { }
class Throwable { Throwable(); Throwable(String m); Throwable(String m, Throwable c); Throwable(Throwable c); String getMessage(); String getLocalizedMessage(); Throwable getCause(); Throwable initCause(Throwable c); }
`,
  "java.util": `
interface Iterator<E> { boolean hasNext(); E next(); default void remove(); default void forEachRemaining(Consumer<? super E> action); }
interface Collection<E> extends Iterable<E> {
  int size(); boolean isEmpty(); boolean contains(Object o); boolean add(E e); boolean remove(Object o); void clear();
  boolean addAll(Collection<? extends E> c); boolean containsAll(Collection<?> c); boolean removeAll(Collection<?> c); boolean retainAll(Collection<?> c);
  default boolean removeIf(Predicate<? super E> test); Object[] toArray(); <T> T[] toArray(T[] a); default <T> T[] toArray(IntFunction<T[]> make); default Stream<E> stream();
}
interface List<E> extends Collection<E> {
  E get(int i); E set(int i, E e); void add(int i, E e); E remove(int i); int indexOf(Object o); int lastIndexOf(Object o); boolean addAll(int i, Collection<? extends E> c);
  List<E> subList(int from, int to); default void sort(Comparator<? super E> c); default void replaceAll(UnaryOperator<E> f);
  default E getFirst(); default E getLast(); default E removeFirst(); default E removeLast(); default void addFirst(E e); default void addLast(E e); default List<E> reversed();
  static <E> List<E> of(E... items); static <E> List<E> copyOf(Collection<? extends E> c);
}
interface Queue<E> extends Collection<E> { boolean offer(E e); E poll(); E peek(); E remove(); E element(); }
interface Deque<E> extends Queue<E> {
  void addFirst(E e); void addLast(E e); boolean offerFirst(E e); boolean offerLast(E e); E removeFirst(); E removeLast(); E pollFirst(); E pollLast();
  E getFirst(); E getLast(); E peekFirst(); E peekLast(); void push(E e); E pop(); Iterator<E> descendingIterator(); boolean removeFirstOccurrence(Object o); boolean removeLastOccurrence(Object o);
}
class ArrayList<E> implements List<E> { ArrayList(); ArrayList(int size); ArrayList(Collection<? extends E> c); void ensureCapacity(int n); void trimToSize(); }
class LinkedList<E> implements List<E>, Deque<E> { LinkedList(); LinkedList(Collection<? extends E> c); }
class Vector<E> implements List<E> { Vector(); Vector(int size); Vector(Collection<? extends E> c); E elementAt(int i); E firstElement(); E lastElement(); void addElement(E e); }
class Stack<E> extends Vector<E> { Stack(); E push(E e); E pop(); E peek(); boolean empty(); int search(Object o); }
class ArrayDeque<E> implements Deque<E> { ArrayDeque(); ArrayDeque(int size); ArrayDeque(Collection<? extends E> c); }
class PriorityQueue<E> implements Queue<E> { PriorityQueue(); PriorityQueue(int size); PriorityQueue(Comparator<? super E> c); PriorityQueue(int size, Comparator<? super E> c); PriorityQueue(Collection<? extends E> c); Comparator<? super E> comparator(); }
interface Set<E> extends Collection<E> { static <E> Set<E> of(E... items); static <E> Set<E> copyOf(Collection<? extends E> c); }
interface SortedSet<E> extends Set<E> { E first(); E last(); SortedSet<E> headSet(E to); SortedSet<E> tailSet(E from); SortedSet<E> subSet(E from, E to); Comparator<? super E> comparator(); }
interface NavigableSet<E> extends SortedSet<E> {
  E floor(E e); E ceiling(E e); E lower(E e); E higher(E e); E pollFirst(); E pollLast(); NavigableSet<E> descendingSet(); Iterator<E> descendingIterator();
  NavigableSet<E> headSet(E to, boolean inclusive); NavigableSet<E> tailSet(E from, boolean inclusive); NavigableSet<E> subSet(E from, boolean a, E to, boolean b);
}
class HashSet<E> implements Set<E> { HashSet(); HashSet(int size); HashSet(int size, float load); HashSet(Collection<? extends E> c); }
class LinkedHashSet<E> extends HashSet<E> { LinkedHashSet(); LinkedHashSet(int size); LinkedHashSet(Collection<? extends E> c); }
class TreeSet<E> implements NavigableSet<E> { TreeSet(); TreeSet(Comparator<? super E> c); TreeSet(Collection<? extends E> c); }
interface Map<K, V> {
  interface Entry<K, V> {
    K getKey(); V getValue(); V setValue(V v);
    static <K extends Comparable<? super K>, V> Comparator<Map.Entry<K, V>> comparingByKey(); static <K, V> Comparator<Map.Entry<K, V>> comparingByKey(Comparator<? super K> c);
    static <K, V extends Comparable<? super V>> Comparator<Map.Entry<K, V>> comparingByValue(); static <K, V> Comparator<Map.Entry<K, V>> comparingByValue(Comparator<? super V> c);
  }
  int size(); boolean isEmpty(); V get(Object k); V put(K k, V v); V remove(Object k); boolean containsKey(Object k); boolean containsValue(Object v); void clear();
  void putAll(Map<? extends K, ? extends V> m); Set<K> keySet(); Collection<V> values(); Set<Map.Entry<K, V>> entrySet();
  default V getOrDefault(Object k, V v); default V putIfAbsent(K k, V v); default boolean remove(Object k, Object v); default V replace(K k, V v); default boolean replace(K k, V a, V b);
  default V computeIfAbsent(K k, Function<? super K, ? extends V> f); default V computeIfPresent(K k, BiFunction<? super K, ? super V, ? extends V> f);
  default V compute(K k, BiFunction<? super K, ? super V, ? extends V> f); default V merge(K k, V v, BiFunction<? super V, ? super V, ? extends V> f);
  default void forEach(BiConsumer<? super K, ? super V> f); default void replaceAll(BiFunction<? super K, ? super V, ? extends V> f);
  static <K, V> Map<K, V> of();
  static <K, V> Map<K, V> of(K a, V b); static <K, V> Map<K, V> of(K a, V b, K c, V d); static <K, V> Map<K, V> of(K a, V b, K c, V d, K e, V f);
  static <K, V> Map<K, V> of(K a, V b, K c, V d, K e, V f, K g, V h); static <K, V> Map<K, V> of(K a, V b, K c, V d, K e, V f, K g, V h, K i, V j);
  static <K, V> Map<K, V> of(K a, V b, K c, V d, K e, V f, K g, V h, K i, V j, K k, V l);
  static <K, V> Map<K, V> of(K a, V b, K c, V d, K e, V f, K g, V h, K i, V j, K k, V l, K m, V n);
  static <K, V> Map<K, V> of(K a, V b, K c, V d, K e, V f, K g, V h, K i, V j, K k, V l, K m, V n, K o, V p);
  static <K, V> Map<K, V> of(K a, V b, K c, V d, K e, V f, K g, V h, K i, V j, K k, V l, K m, V n, K o, V p, K q, V r);
  static <K, V> Map<K, V> of(K a, V b, K c, V d, K e, V f, K g, V h, K i, V j, K k, V l, K m, V n, K o, V p, K q, V r, K s, V t);
  static <K, V> Map.Entry<K, V> entry(K k, V v); static <K, V> Map<K, V> ofEntries(Map.Entry<? extends K, ? extends V>... e); static <K, V> Map<K, V> copyOf(Map<? extends K, ? extends V> m);
}
interface SortedMap<K, V> extends Map<K, V> { K firstKey(); K lastKey(); SortedMap<K, V> headMap(K to); SortedMap<K, V> tailMap(K from); SortedMap<K, V> subMap(K from, K to); Comparator<? super K> comparator(); }
interface NavigableMap<K, V> extends SortedMap<K, V> {
  K floorKey(K k); K ceilingKey(K k); K lowerKey(K k); K higherKey(K k); Map.Entry<K, V> floorEntry(K k); Map.Entry<K, V> ceilingEntry(K k); Map.Entry<K, V> lowerEntry(K k); Map.Entry<K, V> higherEntry(K k);
  Map.Entry<K, V> firstEntry(); Map.Entry<K, V> lastEntry(); Map.Entry<K, V> pollFirstEntry(); Map.Entry<K, V> pollLastEntry(); NavigableMap<K, V> descendingMap(); NavigableSet<K> navigableKeySet(); NavigableSet<K> descendingKeySet();
  NavigableMap<K, V> headMap(K to, boolean inclusive); NavigableMap<K, V> tailMap(K from, boolean inclusive);
}
class HashMap<K, V> implements Map<K, V> { HashMap(); HashMap(int size); HashMap(int size, float load); HashMap(Map<? extends K, ? extends V> m); }
class LinkedHashMap<K, V> extends HashMap<K, V> { LinkedHashMap(); LinkedHashMap(int size); LinkedHashMap(int size, float load); LinkedHashMap(int size, float load, boolean byAccess); LinkedHashMap(Map<? extends K, ? extends V> m); }
class TreeMap<K, V> implements NavigableMap<K, V> { TreeMap(); TreeMap(Comparator<? super K> c); TreeMap(Map<? extends K, ? extends V> m); }
interface Comparator<T> {
  int compare(T a, T b); default Comparator<T> reversed(); default Comparator<T> thenComparing(Comparator<? super T> c);
  default <U extends Comparable<? super U>> Comparator<T> thenComparing(Function<? super T, ? extends U> f); default <U> Comparator<T> thenComparing(Function<? super T, ? extends U> f, Comparator<? super U> c);
  default Comparator<T> thenComparingInt(ToIntFunction<? super T> f); default Comparator<T> thenComparingLong(ToLongFunction<? super T> f); default Comparator<T> thenComparingDouble(ToDoubleFunction<? super T> f);
  static <T, U extends Comparable<? super U>> Comparator<T> comparing(Function<? super T, ? extends U> f); static <T, U> Comparator<T> comparing(Function<? super T, ? extends U> f, Comparator<? super U> c);
  static <T> Comparator<T> comparingInt(ToIntFunction<? super T> f); static <T> Comparator<T> comparingLong(ToLongFunction<? super T> f); static <T> Comparator<T> comparingDouble(ToDoubleFunction<? super T> f);
  static <T extends Comparable<? super T>> Comparator<T> naturalOrder(); static <T extends Comparable<? super T>> Comparator<T> reverseOrder();
  static <T> Comparator<T> nullsFirst(Comparator<? super T> c); static <T> Comparator<T> nullsLast(Comparator<? super T> c);
}
final class Objects {
  static boolean equals(Object a, Object b); static int hash(Object... v); static int hashCode(Object o); static String toString(Object o); static String toString(Object o, String s); static boolean isNull(Object o); static boolean nonNull(Object o);
  static <T> T requireNonNull(T o); static <T> T requireNonNull(T o, String m); static <T> T requireNonNullElse(T o, T other); static <T> int compare(T a, T b, Comparator<? super T> c); static int checkIndex(int i, int n);
}
final class Optional<T> {
  static <T> Optional<T> of(T v); static <T> Optional<T> ofNullable(T v); static <T> Optional<T> empty(); boolean isPresent(); boolean isEmpty(); T get(); T orElse(T v); T orElseGet(Supplier<? extends T> f); T orElseThrow();
  <X extends Throwable> T orElseThrow(Supplier<? extends X> f) throws X; void ifPresent(Consumer<? super T> f); void ifPresentOrElse(Consumer<? super T> f, Runnable r); <U> Optional<U> map(Function<? super T, ? extends U> f); Optional<T> filter(Predicate<? super T> f);
}
final class OptionalInt { boolean isPresent(); boolean isEmpty(); int getAsInt(); int orElse(int v); int orElseThrow(); void ifPresent(IntConsumer f); }
final class OptionalLong { boolean isPresent(); boolean isEmpty(); long getAsLong(); long orElse(long v); long orElseThrow(); }
final class OptionalDouble { boolean isPresent(); boolean isEmpty(); double getAsDouble(); double orElse(double v); double orElseThrow(); }
class Random { Random(); Random(long seed); int nextInt(); int nextInt(int n); int nextInt(int from, int to); long nextLong(); double nextDouble(); boolean nextBoolean(); }
final class Collections {
  static <T extends Comparable<? super T>> void sort(List<T> l); static <T> void sort(List<T> l, Comparator<? super T> c); static void reverse(List<?> l); static void swap(List<?> l, int a, int b); static <T> boolean addAll(Collection<? super T> c, T... items);
  static <T extends Comparable<? super T>> T max(Collection<? extends T> c); static <T> T max(Collection<? extends T> c, Comparator<? super T> o); static <T extends Comparable<? super T>> T min(Collection<? extends T> c); static <T> T min(Collection<? extends T> c, Comparator<? super T> o);
  static int frequency(Collection<?> c, Object o); static <T> List<T> nCopies(int n, T v); static <T> void fill(List<? super T> l, T v); static <T> Comparator<T> reverseOrder(); static <T> Comparator<T> reverseOrder(Comparator<T> c);
  static <T> List<T> unmodifiableList(List<? extends T> l); static <T> Set<T> unmodifiableSet(Set<? extends T> s); static <K, V> Map<K, V> unmodifiableMap(Map<? extends K, ? extends V> m); static <T> Collection<T> unmodifiableCollection(Collection<? extends T> c);
  static <T> List<T> emptyList(); static <T> Set<T> emptySet(); static <K, V> Map<K, V> emptyMap(); static <T> List<T> singletonList(T v); static <T> Set<T> singleton(T v); static void shuffle(List<?> l); static void shuffle(List<?> l, Random r);
  static <T> int binarySearch(List<? extends Comparable<? super T>> l, T v); static <T> int binarySearch(List<? extends T> l, T v, Comparator<? super T> c); static void rotate(List<?> l, int n); static boolean disjoint(Collection<?> a, Collection<?> b);
}
final class Arrays {
  ${["int", "long", "double", "char", "byte", "short", "float"]
    .map(
      (t) => `static void sort(${t}[] a); static void sort(${t}[] a, int from, int to); static int binarySearch(${t}[] a, ${t} v); static int binarySearch(${t}[] a, int from, int to, ${t} v);`,
    )
    .join("\n  ")}
  ${["int", "long", "double", "char", "byte", "short", "float", "boolean", "Object"]
    .map(
      (t) =>
        `static String toString(${t}[] a); static int hashCode(${t}[] a); static boolean equals(${t}[] a, ${t}[] b); static void fill(${t}[] a, ${t} v); static void fill(${t}[] a, int from, int to, ${t} v);` +
        (t === "Object" ? "" : ` static ${t}[] copyOf(${t}[] a, int n); static ${t}[] copyOfRange(${t}[] a, int from, int to);`),
    )
    .join("\n  ")}
  static <T> T[] copyOf(T[] a, int n); static <T> T[] copyOfRange(T[] a, int from, int to); static void sort(Object[] a); static void sort(Object[] a, int from, int to); static <T> void sort(T[] a, Comparator<? super T> c); static <T> void sort(T[] a, int from, int to, Comparator<? super T> c);
  static int binarySearch(Object[] a, Object v); static <T> int binarySearch(T[] a, T v, Comparator<? super T> c); static <T> List<T> asList(T... a); static String deepToString(Object[] a); static boolean deepEquals(Object[] a, Object[] b); static int deepHashCode(Object[] a);
  static IntStream stream(int[] a); static IntStream stream(int[] a, int from, int to); static LongStream stream(long[] a); static DoubleStream stream(double[] a); static <T> Stream<T> stream(T[] a);
  static void setAll(int[] a, IntUnaryOperator f); static void setAll(long[] a, IntToLongFunction f); static void setAll(double[] a, IntToDoubleFunction f); static <T> void setAll(T[] a, IntFunction<? extends T> f);
}
`,
  "java.util.function": `
interface Function<T, R> { R apply(T t); default <V> Function<T, V> andThen(Function<? super R, ? extends V> f); default <V> Function<V, R> compose(Function<? super V, ? extends T> f); static <T> Function<T, T> identity(); }
interface BiFunction<T, U, R> { R apply(T t, U u); default <V> BiFunction<T, U, V> andThen(Function<? super R, ? extends V> f); }
interface UnaryOperator<T> extends Function<T, T> { static <T> UnaryOperator<T> identity(); }
interface BinaryOperator<T> extends BiFunction<T, T, T> { static <T> BinaryOperator<T> minBy(Comparator<? super T> c); static <T> BinaryOperator<T> maxBy(Comparator<? super T> c); }
interface Supplier<T> { T get(); }
interface Consumer<T> { void accept(T t); default Consumer<T> andThen(Consumer<? super T> f); }
interface BiConsumer<T, U> { void accept(T t, U u); }
interface Predicate<T> { boolean test(T t); default Predicate<T> and(Predicate<? super T> f); default Predicate<T> or(Predicate<? super T> f); default Predicate<T> negate(); static <T> Predicate<T> not(Predicate<? super T> f); static <T> Predicate<T> isEqual(Object o); }
interface BiPredicate<T, U> { boolean test(T t, U u); }
interface ToIntFunction<T> { int applyAsInt(T t); }
interface ToLongFunction<T> { long applyAsLong(T t); }
interface ToDoubleFunction<T> { double applyAsDouble(T t); }
interface ToIntBiFunction<T, U> { int applyAsInt(T t, U u); }
interface ToDoubleBiFunction<T, U> { double applyAsDouble(T t, U u); }
interface BooleanSupplier { boolean getAsBoolean(); }
interface ObjIntConsumer<T> { void accept(T t, int v); }
${[
  ["Int", "int"],
  ["Long", "long"],
  ["Double", "double"],
]
  .map(
    ([N, t]) => `interface ${N}Function<R> { R apply(${t} v); }
interface ${N}Predicate { boolean test(${t} v); default ${N}Predicate and(${N}Predicate f); default ${N}Predicate or(${N}Predicate f); default ${N}Predicate negate(); }
interface ${N}UnaryOperator { ${t} applyAs${N}(${t} v); default ${N}UnaryOperator andThen(${N}UnaryOperator f); default ${N}UnaryOperator compose(${N}UnaryOperator f); }
interface ${N}BinaryOperator { ${t} applyAs${N}(${t} a, ${t} b); }
interface ${N}Consumer { void accept(${t} v); }
interface ${N}Supplier { ${t} getAs${N}(); }`,
  )
  .join("\n")}
interface IntToLongFunction { long applyAsLong(int v); }
interface IntToDoubleFunction { double applyAsDouble(int v); }
interface LongToIntFunction { int applyAsInt(long v); }
interface DoubleToIntFunction { int applyAsInt(double v); }
`,
  "java.util.stream": `
interface Stream<T> {
  Stream<T> filter(Predicate<? super T> f); <R> Stream<R> map(Function<? super T, ? extends R> f); IntStream mapToInt(ToIntFunction<? super T> f); LongStream mapToLong(ToLongFunction<? super T> f); DoubleStream mapToDouble(ToDoubleFunction<? super T> f);
  <R> Stream<R> flatMap(Function<? super T, ? extends Stream<? extends R>> f); Stream<T> distinct(); Stream<T> sorted(); Stream<T> sorted(Comparator<? super T> c); Stream<T> peek(Consumer<? super T> f); Stream<T> limit(long n); Stream<T> skip(long n);
  Stream<T> takeWhile(Predicate<? super T> f); Stream<T> dropWhile(Predicate<? super T> f); void forEach(Consumer<? super T> f); Object[] toArray(); <A> A[] toArray(IntFunction<A[]> make);
  T reduce(T start, BinaryOperator<T> f); Optional<T> reduce(BinaryOperator<T> f); <U> U reduce(U start, BiFunction<U, ? super T, U> f, BinaryOperator<U> g); <R, A> R collect(Collector<? super T, A, R> c); List<T> toList();
  Optional<T> min(Comparator<? super T> c); Optional<T> max(Comparator<? super T> c); long count(); boolean anyMatch(Predicate<? super T> f); boolean allMatch(Predicate<? super T> f); boolean noneMatch(Predicate<? super T> f); Optional<T> findFirst(); Optional<T> findAny();
  Iterator<T> iterator(); static <T> Stream<T> of(T... items); static <T> Stream<T> empty(); static <T> Stream<T> iterate(T start, UnaryOperator<T> f); static <T> Stream<T> iterate(T start, Predicate<? super T> test, UnaryOperator<T> f); static <T> Stream<T> generate(Supplier<? extends T> f);
  static <T> Stream<T> concat(Stream<? extends T> a, Stream<? extends T> b);
}
${[
  ["Int", "int", "Integer", "int"],
  ["Long", "long", "Long", "long"],
  ["Double", "double", "Double", "double"],
]
  .map(
    ([N, t, B]) => `interface ${N}Stream {
  ${N}Stream filter(${N}Predicate f); ${N}Stream map(${N}UnaryOperator f); <R> Stream<R> mapToObj(${N}Function<? extends R> f); Stream<${B}> boxed(); ${N}Stream distinct(); ${N}Stream sorted(); ${N}Stream peek(${N}Consumer f); ${N}Stream limit(long n); ${N}Stream skip(long n);
  void forEach(${N}Consumer f); ${t}[] toArray(); ${t} reduce(${t} start, ${N}BinaryOperator f); Optional${N} reduce(${N}BinaryOperator f); ${t} sum(); Optional${N} min(); Optional${N} max(); long count(); OptionalDouble average();
  boolean anyMatch(${N}Predicate f); boolean allMatch(${N}Predicate f); boolean noneMatch(${N}Predicate f); Optional${N} findFirst(); static ${N}Stream of(${t}... v); static ${N}Stream empty(); static ${N}Stream iterate(${t} start, ${N}UnaryOperator f); static ${N}Stream iterate(${t} start, ${N}Predicate test, ${N}UnaryOperator f);
  ${N === "Int" ? "IntStream takeWhile(IntPredicate f); LongStream asLongStream(); LongStream mapToLong(IntToLongFunction f); DoubleStream asDoubleStream(); DoubleStream mapToDouble(IntToDoubleFunction f); static IntStream generate(IntSupplier f);" : ""}
  ${N === "Double" ? "IntStream mapToInt(DoubleToIntFunction f);" : `static ${N}Stream range(${t} a, ${t} b); static ${N}Stream rangeClosed(${t} a, ${t} b);`}
  ${N === "Long" ? "IntStream mapToInt(LongToIntFunction f);" : ""}
}`,
  )
  .join("\n")}
interface Collector<T, A, R> { }
final class Collectors {
  static <T> Collector<T, ?, List<T>> toList(); static <T> Collector<T, ?, Set<T>> toSet(); static <T> Collector<T, ?, List<T>> toUnmodifiableList(); static <T, C extends Collection<T>> Collector<T, ?, C> toCollection(Supplier<C> f);
  static Collector<CharSequence, ?, String> joining(); static Collector<CharSequence, ?, String> joining(CharSequence by); static Collector<CharSequence, ?, String> joining(CharSequence by, CharSequence before, CharSequence after);
  static <T> Collector<T, ?, Long> counting(); static <T> Collector<T, ?, Integer> summingInt(ToIntFunction<? super T> f); static <T> Collector<T, ?, Long> summingLong(ToLongFunction<? super T> f); static <T> Collector<T, ?, Double> summingDouble(ToDoubleFunction<? super T> f);
  static <T> Collector<T, ?, Double> averagingInt(ToIntFunction<? super T> f); static <T> Collector<T, ?, Double> averagingDouble(ToDoubleFunction<? super T> f);
  static <T> Collector<T, ?, Optional<T>> minBy(Comparator<? super T> c); static <T> Collector<T, ?, Optional<T>> maxBy(Comparator<? super T> c); static <T, U, A, R> Collector<T, ?, R> mapping(Function<? super T, ? extends U> f, Collector<? super U, A, R> c); static <T, A, R> Collector<T, ?, R> filtering(Predicate<? super T> f, Collector<? super T, A, R> c);
  static <T, K> Collector<T, ?, Map<K, List<T>>> groupingBy(Function<? super T, ? extends K> f); static <T, K, A, D> Collector<T, ?, Map<K, D>> groupingBy(Function<? super T, ? extends K> f, Collector<? super T, A, D> c);
  static <T, K, D, A, M extends Map<K, D>> Collector<T, ?, M> groupingBy(Function<? super T, ? extends K> f, Supplier<M> make, Collector<? super T, A, D> c);
  static <T> Collector<T, ?, Map<Boolean, List<T>>> partitioningBy(Predicate<? super T> f); static <T, D, A> Collector<T, ?, Map<Boolean, D>> partitioningBy(Predicate<? super T> f, Collector<? super T, A, D> c);
  static <T, K, U> Collector<T, ?, Map<K, U>> toMap(Function<? super T, ? extends K> k, Function<? super T, ? extends U> v); static <T, K, U> Collector<T, ?, Map<K, U>> toMap(Function<? super T, ? extends K> k, Function<? super T, ? extends U> v, BinaryOperator<U> f);
  static <T, K, U, M extends Map<K, U>> Collector<T, ?, M> toMap(Function<? super T, ? extends K> k, Function<? super T, ? extends U> v, BinaryOperator<U> f, Supplier<M> make);
}
`,
};

/** `Name < Parent: constructors`, where `s` is a message, `c` a cause and `i` an index. */
const exceptions: Record<string, string> = {
  "java.lang": `Exception<Throwable: s sc c|Error<Throwable: s sc c|RuntimeException<Exception: s sc c|ArithmeticException<RuntimeException: s|NullPointerException<RuntimeException: s|ClassCastException<RuntimeException: s
IndexOutOfBoundsException<RuntimeException: s i|ArrayIndexOutOfBoundsException<IndexOutOfBoundsException: s i|StringIndexOutOfBoundsException<IndexOutOfBoundsException: s i|NegativeArraySizeException<RuntimeException: s|ArrayStoreException<RuntimeException: s
IllegalArgumentException<RuntimeException: s sc c|NumberFormatException<IllegalArgumentException: s|IllegalStateException<RuntimeException: s sc c|UnsupportedOperationException<RuntimeException: s sc c|CloneNotSupportedException<Exception: s
VirtualMachineError<Error: s sc c|StackOverflowError<VirtualMachineError: s|OutOfMemoryError<VirtualMachineError: s|AssertionError<Error: o sc|InterruptedException<Exception: s|MatchException<RuntimeException: sc`,
  "java.util": `NoSuchElementException<RuntimeException: s sc c|InputMismatchException<NoSuchElementException: s|ConcurrentModificationException<RuntimeException: s sc c|EmptyStackException<RuntimeException:
IllegalFormatException<IllegalArgumentException:|MissingFormatArgumentException<IllegalFormatException: s|UnknownFormatConversionException<IllegalFormatException: s|IllegalFormatConversionException<IllegalFormatException:`,
};

/** Classes of Java that are refused by name instead of reported as unknown. */
export const unavailable = new Set(
  `Appendable AutoCloseable ClassLoader ClassNotFoundException Cloneable InheritableThreadLocal InternalError Module Process ProcessBuilder Readable ReflectiveOperationException Runtime SecurityException SecurityManager StackWalker StrictMath
  StringBuffer Thread ThreadGroup ThreadLocal Void AbstractCollection AbstractList AbstractMap AbstractQueue AbstractSet Base64 BitSet Calendar Currency Date Dictionary DoubleSummaryStatistics EnumMap EnumSet Enumeration Formatter
  GregorianCalendar HexFormat Hashtable IdentityHashMap IntSummaryStatistics ListIterator Locale LongSummaryStatistics PrimitiveIterator Properties RandomAccess Scanner SequencedCollection SequencedMap SequencedSet ServiceLoader Spliterator
  SplittableRandom StringJoiner StringTokenizer TimeZone Timer TimerTask UUID WeakHashMap ObjDoubleConsumer ObjLongConsumer ToLongBiFunction LongToDoubleFunction DoubleToLongFunction BaseStream Gatherer Gatherers StreamSupport
  BigInteger BigDecimal BufferedReader InputStream InputStreamReader File Files Path Paths IOException UncheckedIOException FileReader FileWriter PrintWriter Serializable LocalDate LocalDateTime LocalTime Duration Instant
  ExecutorService Executors Callable Future CompletableFuture TimeUnit ConcurrentHashMap AtomicInteger AtomicLong CountDownLatch ReentrantLock Lock Pattern Matcher DecimalFormat Method Field Constructor`.split(/\s+/),
);

/** The same for methods of the supported classes. */
export const unavailableMethods = new Set(
  `IEEEremainder absExact acosh addElement addSuppressed appendCodePoint asDoubleStream asLifoQueue averagingLong builder byteValue cast ceilDivExact ceilMod chars checkFromIndexSize checkFromToIndex clone codePointBefore codePointCount codePoints
  collectingAndThen compareUnsigned computeIf copyInto copySign cosh decode descriptorString distinct doubles elementAt elements emptyIterator ensureCapacity enumeration exit expm1 fillInStackTrace flatMapToInt flatMapToDouble flatMapToLong flatMapping floatToIntBits forName
  floorDivExact fma forEachOrdered gather gc getBytes getChars getClassLoader getDeclaredField getDeclaredFields getDeclaredMethod getDeclaredMethods getEnumConstants getExponent getField getFields getInterfaces getMethod getMethods getModifiers getPackage
  getProperties getProperty getStackTrace getSuperclass getSuppressed getenv groupingByConcurrent indent indexOfSubList ints isAssignableFrom isInstance isISOControl isInterface isJavaIdentifierPart isJavaIdentifierStart isParallel isRecord isSpaceChar isTitleCase
  lastIndexOfSubList listIterator load loadLibrary log1p longs mapMulti mismatch multiplyFull multiplyHigh newHashMap newHashSet newInstance nextAfter nextBytes nextDown nextFloat nextGaussian nextUp notify notifyAll offsetByCodePoints onClose parallel parallelPrefix
  parallelSetAll parallelSort parallelStream parseUnsignedInt parseUnsignedLong peekFirst printStackTrace readln reducing regionMatches reverseBytes reversed scalb sequential setErr setIn setOut setSeed setStackTrace sinh spliterator splitWithDelimiters stripIndent
  summarizingDouble summarizingInt summarizingLong summaryStatistics synchronizedCollection synchronizedList synchronizedMap synchronizedSet tanh teeing thenComparing toChars toCodePoint toGenericString toUnmodifiableMap toUnmodifiableSet toUnsignedInt
  toUnsignedLong toUnsignedString transform translateEscapes ulp unmodifiableSortedMap unmodifiableSortedSet unordered unsignedMultiplyHigh wait write arrayType asSubclass err in console setProperty clearProperty first last elementsOf`.split(/\s+/),
);

export const packages = new Map<string, Map<string, ClassInfo>>();

const accessOf = (modifiers: Set<string>): Access => (["public", "protected", "private"] as const).find((m) => modifiers.has(m)) ?? "";

/** Reads types against the names that a place in the source can see. */
export interface Names {
  type(name: string, at: TypeNode): Type | null;
}

export function readType(node: TypeNode, names: Names): Type {
  let type: Type;
  if (node.wildcard) type = new Wildcard(node.wildcard, node.bound ? readType(node.bound, names) : null);
  else {
    const found = prims.get(node.name) ?? names.type(node.name, node)!;
    type = found instanceof ClassType && node.args?.length ? new ClassType(found.info, node.args.map((a) => readType(a, names))) : found;
  }
  for (let i = 0; i < node.dims; i++) type = new ArrayType(type);
  return type;
}

export function readTypeParameters(nodes: TypeParameter[]): TypeVar[] {
  return nodes.map((p) => new TypeVar(p.name));
}

export function makeMethod(owner: ClassInfo, node: MethodNode, names: Names): MethodInfo {
  const typeParams = readTypeParameters(node.typeParameters);
  const inner: Names = {
    type: (name, at) => typeParams.find((p) => p.name === name) ?? names.type(name, at),
  };
  typeParams.forEach((p, i) => (p.bounds = node.typeParameters[i].bounds.map((b) => readType(b, inner))));
  const { modifiers } = node;
  const isOpen = owner.kind === "interface" && !["default", "static", "private"].some((m) => modifiers.has(m));
  return {
    owner,
    name: node.name,
    typeParams,
    params: (node.params ?? []).map((p) => readType(p.of, inner)),
    returns: node.returns ? readType(node.returns, inner) : VOID,
    varargs: node.varargs,
    isStatic: modifiers.has("static"),
    isAbstract: isOpen || modifiers.has("abstract"),
    access: owner.kind === "interface" && !modifiers.has("private") ? "public" : accessOf(modifiers),
    throws: node.throws.map((t) => readType(t, inner)),
    node: owner.library ? null : node,
    slots: { size: 0 },
    names: (node.params ?? []).map((p) => p.name),
    body: null,
  };
}

function load(): void {
  const all = new Map<string, ClassInfo>();
  const made: [ClassInfo, ClassNode][] = [];
  const declare = (node: ClassNode, prefix: string, outer: ClassInfo | null) => {
    const info = new ClassInfo(outer ? `${outer.name === "Map" ? "" : `${outer.name}.`}${node.name}` : node.name, `${prefix}${node.name}`, true);
    info.kind = node.kind;
    info.isAbstract = node.kind === "interface" || node.modifiers.has("abstract");
    info.isFinal = node.modifiers.has("final");
    info.access = "public";
    info.params = readTypeParameters(node.typeParameters);
    info.outer = outer;
    made.push([info, node]);
    for (const m of node.members) if (m.type === "ClassNode") info.nested.set(m.name, declare(m, `${prefix}${node.name}$`, info));
    return info;
  };
  for (const [name, source] of Object.entries(sources)) {
    const found = new Map<string, ClassInfo>();
    for (const node of parseLibrary(source).members) if (node.type === "ClassNode") found.set(node.name, declare(node, `${name}.`, null));
    packages.set(name, found);
    for (const [key, info] of found) all.set(key, info);
  }
  for (const key of Object.keys(boxNames)) core[key as keyof typeof core] = all.get(key)!;

  const throwable = core.Throwable;
  const constructor = (owner: ClassInfo, params: Type[]): MethodInfo => ({
    owner,
    name: owner.name,
    typeParams: [],
    params,
    returns: VOID,
    varargs: false,
    isStatic: false,
    isAbstract: false,
    access: "public",
    throws: [],
    node: null,
    slots: { size: 0 },
    names: [],
    body: null,
  });
  for (const [name, list] of Object.entries(exceptions))
    for (const line of list.split(/[|\n]/)) {
      const [, own, parent, forms] = /^(\w+)<(\w+):(.*)$/.exec(line)!;
      const info = new ClassInfo(own, `${name}.${own}`, true);
      info.access = "public";
      info.parent = new ClassType(all.get(parent)!);
      const text = new ClassType(core.String);
      const cause = new ClassType(throwable);
      const parameters: Record<string, Type[]> = { s: [text], sc: [text, cause], c: [cause], i: [prims.get("int")!], o: [objectType()] };
      info.constructors = [constructor(info, []), ...forms.split(" ").filter(Boolean).map((f) => constructor(info, parameters[f]))];
      all.set(own, info);
      packages.get(name)!.set(own, info);
    }
  core.RuntimeException = all.get("RuntimeException")!;
  core.Error = all.get("Error")!;

  for (const [info, node] of made) {
    const names: Names = {
      type(name) {
        const variable = info.params.find((p) => p.name === name);
        if (variable) return variable;
        const [first, ...rest] = name.split(".");
        let found = all.get(first);
        for (const r of rest) found = found?.nested.get(r);
        if (!found) throw new Error(`Unknown library type ${name}`);
        return new ClassType(found);
      },
    };
    info.params.forEach((p, i) => (p.bounds = node.typeParameters[i].bounds.map((b) => readType(b, names))));
    info.parent = node.parent ? (readType(node.parent, names) as ClassType) : node.kind === "class" && info !== core.Object ? objectType() : null;
    info.interfaces = node.interfaces.map((i) => readType(i, names) as ClassType);
    for (const m of node.members) {
      if (m.type === "MethodNode") (m.returns ? info.methods : info.constructors).push(makeMethod(info, m, names));
      else if (m.type === "FieldNode")
        for (const v of m.variables)
          info.fields.set(v.name, { owner: info, name: v.name, type: readType(v.of!, names), isStatic: true, isFinal: true, access: "public", index: 0, value: null, binding: 0 });
    }
  }
}

const boxNames = {
  Object: 0, String: 0, Integer: 0, Long: 0, Double: 0, Float: 0, Boolean: 0, Character: 0, Byte: 0, Short: 0,
  Number: 0, Throwable: 0, Iterable: 0, Enum: 0, Record: 0, Comparable: 0,
};

load();

/** A class of the library that is known to exist. */
export function lib(name: string): ClassInfo {
  for (const classes of packages.values()) {
    const found = classes.get(name);
    if (found) return found;
  }
  throw new Error(`Unknown library class ${name}`);
}
