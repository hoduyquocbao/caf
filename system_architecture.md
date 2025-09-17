.
# Dấu chấm đại diện cho thư mục gốc (root directory) của toàn bộ toolkit. Đây là không gian tên (namespace) cao nhất, chứa tất cả các module, tài nguyên và cấu hình, tạo thành một hệ sinh thái phần mềm hoàn chỉnh và khép kín.
├── core/
# Module 'core': Là trái tim và nền tảng bất biến của toàn bộ framework. Nó chứa những định nghĩa trừu tượng, cơ bản và phổ quát nhất mà mọi thành phần khác đều phải phụ thuộc và tuân theo. Sự ổn định của module này là tối quan trọng đối với toàn bộ hệ thống.
│   ├── Entity (TypeAlias)
#   │   └── 'Entity': Một bí danh kiểu (TypeAlias) cho kiểu dữ liệu số nguyên ('int'). Nó đóng vai trò là một định danh duy nhất, nhẹ và không thay đổi (immutable unique identifier) để tham chiếu đến một đối tượng logic trong môi trường làm việc. Bản thân 'Entity' chỉ là một con số, hoàn toàn không chứa dữ liệu hay hành vi.
│   ├── Anyable (Protocol)
#   │   └── 'Anyable': Một Giao thức (Protocol), định nghĩa một hợp đồng hình thức (formal contract) mà tất cả các lớp dữ liệu 'trait' (-able) phải tuân thủ. Nó hoạt động như một 'marker interface', cho phép hệ thống kiểu (type system) nhận diện và ràng buộc các loại component hợp lệ một cách generic.
│   └── Context<T> (Class)
#   │   └── 'Context': Lớp trung tâm của kiến trúc Entity-Component-System. Nó hoạt động như một cơ sở dữ liệu quan hệ trong bộ nhớ (in-memory relational database) cho toàn bộ trạng thái của ứng dụng, nơi các 'Entity' là các hàng và các 'Component' là các cột dữ liệu.
│       ├── _entities (Property: Set[Entity])
#       │   ├── '_entities': Một thuộc tính private, là một cấu trúc dữ liệu tập hợp (Set). Nó lưu trữ tất cả các 'Entity' ID đang tồn tại. Việc sử dụng Set đảm bảo mỗi ID là duy nhất và cung cấp hiệu suất truy vấn sự tồn tại của một entity gần như tức thời (thời gian phức tạp O(1)).
│       ├── _components (Property: Dict[Type[T], Dict[Entity, T]])
#       │   ├── '_components': Một thuộc tính private, là một cấu trúc dữ liệu từ điển (Dictionary) hai cấp. Cấp một, key là kiểu của component (ví dụ: lớp 'Positionable'), value là một từ điển khác. Cấp hai, key là 'Entity' ID, value là một thể hiện (instance) cụ thể của component đó. Cấu trúc này được tối ưu hóa cho việc truy vấn nhanh các component theo cả loại và entity ID.
│       ├── _counter (Property: int)
#       │   ├── '_counter': Một thuộc tính private, là một bộ đếm số nguyên chỉ tăng (strictly monotonic counter). Nó đảm bảo rằng mỗi 'Entity' được tạo ra sẽ nhận một ID hoàn toàn mới và ID của các entity đã bị hủy sẽ không bao giờ được tái sử dụng, tránh các lỗi tham chiếu tiềm ẩn.
│       ├── entity() -> Entity
#       │   └── 'entity': Một phương thức chịu trách nhiệm tạo ra một 'Entity' mới. Nó yêu cầu một ID từ '_counter', đăng ký ID đó vào tập hợp '_entities', và trả về ID cho lời gọi. Đây là phương thức duy nhất được phê duyệt để tạo một đối tượng logic mới trong hệ thống.
│       ├── destroy(entity: Entity)
#       │   └── 'destroy': Một phương thức để xóa bỏ hoàn toàn một 'entity' và tất cả các component liên quan của nó khỏi 'Context'. Nó sẽ xóa entity ID khỏi '_entities' và xóa tất cả các mục nhập (entry) có key là entity ID đó trong tất cả các từ điển component.
│       ├── add(entity: Entity, component: T)
#       │   └── 'add': Một phương thức để gắn một thể hiện của 'component' vào một 'entity' cụ thể. Nếu entity đã sở hữu một component cùng loại, nó sẽ được ghi đè bằng giá trị mới. Đây là cơ chế chính để định hình, cấu thành dữ liệu và hành vi của một entity.
│       ├── remove(entity: Entity, kind: Type[T])
#       │   └── 'remove': Một phương thức để gỡ bỏ một 'component' của một loại ('kind') nhất định khỏi một 'entity'. Hành động này làm thay đổi bản chất của entity một cách linh động, khiến nó mất đi một tập dữ liệu hoặc một khía cạnh hành vi nào đó.
│       ├── get(entity: Entity, kind: Type[T]) -> Optional[T]
#       │   └── 'get': Một phương thức để truy xuất một thể hiện của 'component' thuộc loại ('kind') được chỉ định từ một 'entity'. Nó trả về thể hiện đó nếu tồn tại, hoặc trả về giá trị 'None' để chỉ ra rằng entity không có component loại này, cho phép xử lý an toàn.
│       ├── has(entity: Entity, kind: Type[T]) -> bool
#       │   └── 'has': Một phương thức để kiểm tra sự tồn tại của một loại component ('kind') trên một 'entity' mà không cần truy xuất toàn bộ dữ liệu của component đó. Nó trả về 'True' nếu có và 'False' nếu không, được tối ưu hóa cho hiệu suất cao.
│       └── view(*kinds: Type[T]) -> Iterable[Entity]
#       │   └── 'view': Phương thức truy vấn cốt lõi và mạnh mẽ nhất của kiến trúc ECS. Nó nhận vào một hoặc nhiều loại component ('kinds') và trả về một đối tượng có thể lặp (Iterable) chứa các 'Entity' ID mà sở hữu *đồng thời tất cả* các loại component được yêu cầu, thông qua việc thực hiện phép giao (intersection) trên các tập key của các từ điển component.
│
├── utilities/
# Module 'utilities': Một thư viện chứa các lớp và cấu trúc dữ liệu tiện ích, thuần túy, không có trạng thái và có thể tái sử dụng trong toàn bộ toolkit. Chúng đóng vai trò là các khối xây dựng cơ bản cho các kiểu dữ liệu phức tạp hơn.
│   ├── Json (TypeAlias)
#   │   └── 'Json': Một bí danh kiểu (TypeAlias) định nghĩa một cấu trúc dữ liệu JSON đệ quy, cho phép kiểm tra kiểu tĩnh (static type checking) đối với các dữ liệu tùy chỉnh.
│   ├── Clock (Class)
#   │   └── 'Clock': Một lớp tiện ích để quản lý thời gian trong ứng dụng, đặc biệt là tính toán delta time giữa các frame, rất quan trọng cho các hệ thống animation và physics.
│   │   ├── _previous (Property: float)
#   │   │   └── '_previous': Thuộc tính private lưu trữ dấu thời gian của lần cập nhật trước.
│   │   └── tick() -> float
#   │   │   └── 'tick': Phương thức cập nhật đồng hồ và trả về khoảng thời gian (tính bằng giây) trôi qua kể từ lần gọi cuối cùng.
│   ├── Vector (Data Class)
#   │   └── 'Vector': Một lớp dữ liệu bất biến (immutable data class) biểu diễn một vector 2D, được sử dụng rộng rãi cho các phép toán vị trí, dịch chuyển và hình học.
│   │   ├── x (Property: float)
#   │   │   └── 'x': Thành phần hoành độ (abscissa) của vector.
│   │   └── y (Property: float)
#   │   │   └── 'y': Thành phần tung độ (ordinate) của vector.
│   ├── Matrix (Data Class)
#   │   └── 'Matrix': Một lớp dữ liệu bất biến biểu diễn một ma trận biến đổi affine 2D (dưới dạng ma trận 3x3), được sử dụng để thực hiện các phép biến đổi hình học như di chuyển (translation), xoay (rotation), và co giãn (scaling) một cách hiệu quả.
│   └── Color (Data Class)
#   │   └── 'Color': Một lớp dữ liệu bất biến để biểu diễn và thao tác với các giá trị màu sắc theo mô hình RGBA.
│       ├── r (Property: int)
#       │   └── 'r': Kênh màu đỏ (Red), lưu trữ dưới dạng một số nguyên trong khoảng [0, 255].
│       ├── g (Property: int)
#       │   └── 'g': Kênh màu xanh lá (Green), lưu trữ dưới dạng một số nguyên trong khoảng [0, 255].
│       ├── b (Property: int)
#       │   └── 'b': Kênh màu xanh dương (Blue), lưu trữ dưới dạng một số nguyên trong khoảng [0, 255].
│       └── a (Property: float)
#       │   └── 'a': Kênh alpha (độ trong suốt), lưu trữ dưới dạng một số thực trong khoảng [0.0, 1.0].
│
├── services/
# Module 'services': Module mới, định nghĩa một mẫu thiết kế Service Locator để quản lý các phụ thuộc (dependencies) trong toàn bộ ứng dụng. Điều này giúp giảm sự耦合 (coupling) giữa các module và làm cho việc thay thế hoặc giả lập (mock) các dịch vụ để kiểm thử trở nên dễ dàng hơn.
│   ├── Service (Protocol)
#   │   └── 'Service': Một Giao thức (Protocol) đánh dấu (marker protocol). Bất kỳ lớp nào muốn được quản lý bởi 'Locator' đều phải tuân thủ giao thức này.
│   └── Locator (Class)
#   │   └── 'Locator': Lớp triển khai mẫu thiết kế Service Locator. Nó hoạt động như một registry trung tâm cho các dịch vụ (các đối tượng singleton quan trọng như 'Context', 'Renderer', 'Messenger', etc.).
│       ├── _services (Property: Dict[Type, Service])
#       │   ├── '_services': Một từ điển private, ánh xạ từ kiểu của dịch vụ tới thể hiện (instance) duy nhất của dịch vụ đó.
│       ├── register(instance: Service)
#       │   └── 'register': Phương thức để đăng ký một thể hiện của dịch vụ vào locator. Kiểu của thể hiện sẽ được sử dụng làm key.
│       └── resolve(kind: Type) -> Optional[Service]
#       │   └── 'resolve': Phương thức để truy xuất một dịch vụ đã được đăng ký dựa trên kiểu ('kind') của nó.
│
├── logging/
# Module 'logging': Module cung cấp một hệ thống ghi log tập trung, có thể cấu hình và mở rộng. Đây là thành phần thiết yếu để gỡ lỗi, theo dõi và giám sát ứng dụng trong môi trường phát triển và sản xuất.
│   ├── Level (Enum)
#   │   └── 'Level': Một kiểu liệt kê (Enum) định nghĩa các cấp độ nghiêm trọng của một thông điệp log: DEBUG, INFO, WARNING, ERROR, CRITICAL.
│   ├── Logger (Protocol)
#   │   └── 'Logger': Một Giao thức (Protocol) định nghĩa giao diện chuẩn cho một trình ghi log. Điều này cho phép hoán đổi các trình ghi log khác nhau (ví dụ: ghi ra console, file, hoặc một dịch vụ mạng).
│   │   └── log(level: Level, message: str)
#   │   │   └── 'log': Phương thức để ghi một 'message' với một cấp độ ('level') cụ thể.
│   └── Console (Class implementing Logger)
#   │   └── 'Console': Một lớp triển khai cụ thể của 'Logger', có nhiệm vụ ghi các thông điệp log ra console của hệ thống, thường được sử dụng trong môi trường phát triển.
│
├── configuration/
# Module 'configuration': Module cung cấp một cơ chế tập trung để quản lý tất cả các thiết lập và cấu hình của ứng dụng. Điều này giúp tách biệt các giá trị cấu hình khỏi logic nghiệp vụ, làm cho ứng dụng dễ dàng tùy chỉnh và bảo trì.
│   └── Configuration (Class)
#   │   └── 'Configuration': Một lớp (thường được triển khai theo mẫu Singleton hoặc Dependency Injection) chứa tất cả các tham số có thể cấu hình.
│       ├── grid (Property: Dict)
#       │   └── 'grid': Một từ điển chứa các thiết lập cho lưới, ví dụ: {'size': 20, 'visible': True, 'color': Color(200, 200, 200, 0.5)}.
│       ├── performance (Property: Dict)
#       │   └── 'performance': Một từ điển chứa các thiết lập liên quan đến hiệu năng, ví dụ: {'throttle': 16, 'culling': True}.
│       └── defaults (Property: Dict)
#       │   └── 'defaults': Một từ điển chứa các giá trị mặc định, ví dụ: {'font': 'default_font_id', 'style': 'default_style_id'}.
│
├── spatial/
# Module 'spatial': Module chuyên dụng cho việc tối ưu hóa hiệu năng các truy vấn không gian. Nó chứa các cấu trúc dữ liệu và thuật toán để tăng tốc độ tìm kiếm các đối tượng dựa trên vị trí của chúng, cực kỳ quan trọng cho các ứng dụng có số lượng lớn các đối tượng đồ họa.
│   ├── Index (Protocol)
#   │   └── 'Index': Một Giao thức (Protocol) định nghĩa giao diện chung cho một cấu trúc dữ liệu chỉ mục không gian. Nó trừu tượng hóa cách thức lưu trữ và truy vấn, cho phép thay thế các thuật toán khác nhau (ví dụ: Quadtree, R-tree) mà không ảnh hưởng đến các system sử dụng nó.
│   │   ├── insert(entity: Entity, boundable: Boundable)
#   │   │   └── 'insert': Một phương thức để thêm một 'entity' và hộp giới hạn ('boundable') của nó vào trong chỉ mục.
│   │   ├── remove(entity: Entity)
#   │   │   └── 'remove': Một phương thức để xóa một 'entity' khỏi chỉ mục.
│   │   └── query(region: any) -> List[Entity]
#   │   │   └── 'query': Một phương thức để truy vấn tất cả các 'entity' có hộp giới hạn giao với một vùng ('region') cho trước.
│   └── Quadtree (Class implementing Index)
#   │   └── 'Quadtree': Một lớp triển khai cụ thể của giao thức 'Index' sử dụng thuật toán Quadtree. Nó chia không gian 2D thành các vùng đệ quy, cho phép truy vấn không gian hiệu quả, đặc biệt là với các đối tượng phân bố không đồng đều.
│
├── assets/
# Module 'assets': Một module chuyên dụng để quản lý các tài nguyên bên ngoài như styles, fonts, và images. Nó trừu tượng hóa việc tải, lưu trữ và truy cập tài nguyên, giúp ứng dụng trở nên linh hoạt và dễ dàng tùy biến giao diện.
│   ├── Style (Data Class)
#   │   └── 'Style': Một lớp dữ liệu định nghĩa một tập hợp các thuộc tính hình ảnh có thể tái sử dụng, tạo thành một phần của một theme.
│   │   ├── id (Property: str)
#   │   │   └── 'id': Định danh chuỗi duy nhất cho style này (ví dụ: 'node:default', 'edge:highlighted').
│   │   ├── fill (Property: Color)
#   │   │   └── 'fill': Màu nền mặc định cho các đối tượng sử dụng style này.
│   │   ├── stroke (Property: Color)
#   │   │   └── 'stroke': Màu đường viền mặc định.
│   │   └── weight (Property: float)
#   │   │   └── 'weight': Độ dày đường viền mặc định.
│   └── Manager (Class)
#   │   └── 'Manager': Lớp singleton (hoặc được inject) chịu trách nhiệm tải, đăng ký và cung cấp quyền truy cập vào tất cả các tài sản.
│       ├── _styles (Property: Dict[str, Style])
#       │   ├── '_styles': Một từ điển private, ánh xạ từ 'id' của style tới đối tượng 'Style' tương ứng.
│       ├── register(style: Style)
#       │   └── 'register': Phương thức để đăng ký một đối tượng 'Style' mới với manager.
│       └── fetch(id: str) -> Optional[Style]
#       │   └── 'fetch': Phương thức để truy xuất một đối tượng 'Style' dựa trên 'id' của nó.
│
├── schema/
# Module 'schema': Module cực kỳ quan trọng, định nghĩa cấu trúc ngữ nghĩa và các quy tắc cho không gian làm việc. Nó biến toolkit từ một công cụ vẽ tự do thành một cônggwood lập mô hình chuyên dụng, có khả năng validation.
│   ├── Definition (Data Class)
#   │   └── 'Definition': Lớp cơ sở cho việc định nghĩa các loại đối tượng trong schema.
│   │   ├── type (Property: str)
#   │   │   └── 'type': Tên định danh duy nhất cho loại đối tượng này (ví dụ: 'trigger', 'action', 'condition').
│   │   └── properties (Property: Dict[str, any])
#   │   │   └── 'properties': Một từ điển định nghĩa các thuộc tính dữ liệu tùy chỉnh mà các đối tượng thuộc loại này có thể có.
│   ├── Rule (Data Class)
#   │   └── 'Rule': Lớp định nghĩa một quy tắc kết nối giữa các loại đối tượng.
│   │   ├── source (Property: str)
#   │   │   └── 'source': 'type' của node nguồn.
│   │   ├── target (Property: str)
#   │   │   └── 'target': 'type' của node đích.
│   │   └── cardinality (Property: str)
#   │   │   └── 'cardinality': Quy tắc về số lượng kết nối ('one-to-one', 'one-to-many').
│   └── Schema (Class)
#   │   └── 'Schema': Lớp chứa toàn bộ định nghĩa về các loại đối tượng và các quy tắc ràng buộc của chúng.
│       ├── _definitions (Property: Dict[str, Definition])
#       │   ├── '_definitions': Một từ điển private, ánh xạ từ 'type' của đối tượng tới 'Definition' tương ứng.
│       ├── _rules (Property: List[Rule])
#       │   ├── '_rules': Một danh sách private chứa tất cả các đối tượng 'Rule' về kết nối.
│       ├── define(definition: Definition)
#       │   └── 'define': Phương thức để thêm một 'Definition' mới vào schema.
│       └── validate(context: Context) -> bool
#       │   └── 'validate': Một phương thức quan trọng để kiểm tra xem trạng thái hiện tại của 'Context' có tuân thủ tất cả các quy tắc trong schema hay không.
│
├── components/
# Module 'components': Kho chứa định nghĩa của tất cả các 'trait' (-able). Mỗi file trong đây là một lớp dữ liệu đơn giản, không có phương thức logic, chỉ dùng để chứa trạng thái.
│   ├── Anchor (Data Class)
#   │   └── 'Anchor': Một cấu trúc dữ liệu thuần túy định nghĩa một điểm kết nối trên một entity. Không phải là một component, mà là một kiểu dữ liệu được sử dụng bởi 'Connectable'.
│   │   ├── id (Property: str)
#   │   │   └── 'id': Một định danh chuỗi duy nhất cho điểm neo này trong phạm vi của entity.
│   │   ├── x (Property: float)
#   │   │   └── 'x': Tọa độ x tương đối của điểm neo so với gốc của entity.
│   │   ├── y (Property: float)
#   │   │   └── 'y': Tọa độ y tương đối của điểm neo so với gốc của entity.
│   │   └── type (Property: str)
#   │   │   └── 'type': Loại điểm neo ('input', 'output', 'bidirectional') để xác định hướng kết nối.
│   ├── Dataable (Trait)
#   │   └── 'Dataable': Trait chứa dữ liệu nghiệp vụ tùy chỉnh, được định nghĩa bởi schema, liên quan đến một entity.
│   │   ├── type (Property: str)
#   │   │   └── 'type': 'type' của entity, tham chiếu đến một 'Definition' trong 'Schema'.
│   │   └── properties (Property: Dict[str, Json])
#   │   │   └── 'properties': Một từ điển chứa dữ liệu thực tế của entity, tuân thủ cấu trúc được định nghĩa trong schema và sử dụng kiểu 'Json' đã định nghĩa.
│   ├── Stateable (Trait)
#   │   └── 'Stateable': Trait dùng để quản lý trạng thái nội tại của một entity trong một quy trình, ví dụ như trạng thái thực thi của một node trong workflow.
│   │   ├── state (Property: str)
#   │   │   └── 'state': Một chuỗi biểu diễn trạng thái hiện tại (ví dụ: 'idle', 'running', 'pending', 'success', 'failed').
│   │   └── error (Property: Optional[str])
#   │   │   └── 'error': Một chuỗi tùy chọn, chứa thông báo lỗi nếu trạng thái là 'failed'.
│   ├── Linkable (Trait)
#   │   └── 'Linkable': Trait đặc biệt dành cho các entity đóng vai trò là kết nối (cạnh).
│   │   ├── source (Property: Entity)
#   │   │   └── 'source': 'Entity' ID của node bắt đầu kết nối.
│   │   ├── target (Property: Entity)
#   │   │   └── 'target': 'Entity' ID của node kết thúc kết nối.
│   ├── Positionable (Trait)
#   │   └── 'Positionable': Trait chứa dữ liệu về vị trí của một entity trong không gian làm việc.
│   │   └── position (Property: Vector)
#   │   │   └── 'position': Thuộc tính lưu trữ tọa độ dưới dạng một đối tượng 'Vector' từ module 'utilities'.
│   ├── Drawable (Trait)
#   │   └── 'Drawable': Trait chứa dữ liệu cốt lõi cần thiết để hiển thị một entity.
│   │   ├── shape (Property: str)
#   │   │   └── 'shape': Một chuỗi định danh hình dạng (ví dụ: 'rectangle', 'path', 'image') mà 'rendering system' sẽ sử dụng để quyết định cách vẽ.
│   │   ├── style (Property: str)
#   │   │   └── 'style': Một chuỗi ID tham chiếu đến một định nghĩa phong cách trong 'AssetManager', cho phép áp dụng theme một cách nhất quán.
│   │   └── layer (Property: int)
#   │   │   └── 'layer': Một số nguyên xác định thứ tự xếp chồng (z-index), ảnh hưởng đến việc đối tượng nào được vẽ lên trên đối tượng nào.
│   ├── Selectable (Trait)
#   │   └── 'Selectable': Trait đánh dấu entity này có thể tương tác với hệ thống lựa chọn.
│   │   └── flag (Property: bool)
#   │   │   └── 'flag': Cờ boolean, 'True' khi entity đang nằm trong vùng lựa chọn hiện tại.
│   ├── Movable (Trait)
#   │   └── 'Movable': Trait đánh dấu entity này có thể thay đổi vị trí.
│   │   └── flag (Property: bool)
#   │   │   └── 'flag': Cờ boolean, 'True' nếu vị trí của entity không bị khóa.
│   ├── Connectable (Trait)
#   │   └── 'Connectable': Trait cho phép entity có các điểm neo để tạo kết nối.
│   │   ├── inputs (Property: List[Anchor])
#   │   │   └── 'inputs': Một danh sách các đối tượng 'Anchor' được định nghĩa là điểm nhận kết nối.
│   │   └── outputs (Property: List[Anchor])
#   │   │   └── 'outputs': Một danh sách các đối tượng 'Anchor' được định nghĩa là điểm bắt đầu kết nối.
│   ├── Boundable (Trait)
#   │   └── 'Boundable': Trait định nghĩa hộp giới hạn hình chữ nhật bao quanh một entity, dùng cho việc tính toán va chạm và lựa chọn.
│   │   ├── width (Property: float)
#   │   │   └── 'width': Chiều rộng của hộp giới hạn.
│   │   └── height (Property: float)
#   │   │   └── 'height': Chiều cao của hộp giới hạn.
│   ├── Stylable (Trait)
#   │   └── 'Stylable': Trait chứa các thuộc tính phong cách tùy chỉnh, sẽ ghi đè lên phong cách được định nghĩa trong 'Drawable'.
│   │   ├── fill (Property: Color)
#   │   │   └── 'fill': Màu nền của entity, sử dụng đối tượng 'Color'.
│   │   ├── stroke (Property: Color)
#   │   │   └── 'stroke': Màu đường viền của entity, sử dụng đối tượng 'Color'.
│   │   └── weight (Property: float)
#   │   │   └── 'weight': Độ dày của đường viền, tính bằng pixel.
│   ├── Hoverable (Trait)
#   │   └── 'Hoverable': Trait cho phép entity phản ứng với sự kiện di chuột qua.
│   │   └── flag (Property: bool)
#   │   │   └── 'flag': Cờ boolean, được 'input system' đặt thành 'True' khi con trỏ chuột nằm trên entity.
│   ├── Visibleable (Trait)
#   │   └── 'Visibleable': Trait được quản lý bởi 'culling system', đánh dấu rằng entity hiện đang nằm trong tầm nhìn của viewport.
│   │   └── flag (Property: bool)
#   │   │   └── 'flag': Cờ boolean, 'True' nếu ít nhất một phần của entity nằm trong viewport.
│   ├── Dirtyable (Trait)
#   │   └── 'Dirtyable': Một trait tối ưu hóa, dùng để đánh dấu rằng một entity đã bị thay đổi và cần được các system khác (như rendering, validation, spatial index) xử lý lại. Điều này giúp tránh việc phải quét toàn bộ các entity mỗi frame.
│   │   └── flag (Property: bool)
#   │   │   └── 'flag': Cờ boolean, được đặt thành 'True' bởi các system làm thay đổi entity, và đặt về 'False' bởi các system đã xử lý nó.
│   ├── Executableable (Trait)
#   │   └── 'Executableable': Một trait đánh dấu rằng một entity (thường là một node) đại diện cho một hành động có thể được thực thi bởi 'simulation engine'.
│   │   └── runner (Property: str)
#   │   │   └── 'runner': Một chuỗi định danh tên của 'Runner' (logic thực thi) cụ thể sẽ được sử dụng để chạy entity này.
│   ├── Asynchronousable (Trait)
#   │   └── 'Asynchronousable': Một trait đánh dấu rằng việc thực thi của một entity là bất đồng bộ. 'Simulation Engine' sẽ không chờ kết quả ngay lập tức mà sẽ tiếp tục và chờ một tín hiệu hoàn thành sau.
│   │   └── flag (Property: bool)
#   │   │   └── 'flag': Cờ boolean, 'True' nếu 'Runner' của entity này là bất đồng bộ.
│   ├── Valuable (Trait)
#   │   └── 'Valuable': Trait chứa dữ liệu vào/ra của một node trong quá trình thực thi workflow, cho phép dữ liệu chảy từ node này sang node khác.
│   │   ├── inputs (Property: Dict[str, Json])
#   │   │   └── 'inputs': Một từ điển chứa các giá trị đầu vào mà node nhận được từ các kết nối đến, sử dụng kiểu 'Json'.
│   │   └── outputs (Property: Dict[str, Json])
#   │   │   └── 'outputs': Một từ điển chứa các giá trị đầu ra mà node tạo ra sau khi thực thi, sử dụng kiểu 'Json'.
│   ├── Metadataable (Trait)
#   │   └── 'Metadataable': Một trait chứa các thông tin meta về một entity, không ảnh hưởng trực tiếp đến logic nhưng hữu ích cho việc quản lý và debug.
│   │   ├── creator (Property: str)
#   │   │   └── 'creator': ID của người dùng hoặc tiến trình đã tạo ra entity.
│   │   └── created (Property: int)
#   │   │   └── 'created': Dấu thời gian (timestamp) Unix ghi lại thời điểm entity được tạo.
│   └── Persistable (Trait)
#   │   └── 'Persistable': Một trait chi tiết hơn 'Serializable', cho phép kiểm soát việc một entity có được lưu vào file hay không. Hữu ích cho các đối tượng tạm thời trên UI (ví dụ: các handle điều khiển).
│       └── flag (Property: bool)
#       │   └── 'flag': Cờ boolean, 'True' nếu entity và các component của nó sẽ được lưu lại.
│
├── interaction/
# Module 'interaction': Module chịu trách nhiệm quản lý trạng thái và logic của các tương tác phức tạp từ người dùng. Nó cho phép chuyển đổi giữa các "chế độ" (mode) khác nhau như chọn, di chuyển, tạo kết nối, v.v.
│   ├── Mode (Protocol)
#   │   └── 'Mode': Một Giao thức (Protocol) định nghĩa giao diện chung cho một chế độ tương tác, bao gồm các phương thức vòng đời và xử lý sự kiện chi tiết.
│   │   ├── enter(context: Context)
#   │   │   └── 'enter': Phương thức được gọi một lần khi chuyển sang chế độ này. Dùng để khởi tạo trạng thái nội bộ của chế độ.
│   │   ├── exit(context: Context)
#   │   │   └── 'exit': Phương thức được gọi một lần khi thoát khỏi chế độ này. Dùng để dọn dẹp tài nguyên hoặc hoàn tất các hành động dở dang.
│   │   ├── pointerdown(context: Context, event: Event)
#   │   │   └── 'pointerdown': Phương thức xử lý sự kiện khi người dùng nhấn chuột hoặc chạm vào màn hình.
│   │   ├── pointermove(context: Context, event: Event)
#   │   │   └── 'pointermove': Phương thức xử lý sự kiện khi người dùng di chuyển con trỏ.
│   │   ├── pointerup(context: Context, event: Event)
#   │   │   └── 'pointerup': Phương thức xử lý sự kiện khi người dùng nhả chuột hoặc kết thúc chạm.
│   │   └── keydown(context: Context, event: Event)
#   │   │   └── 'keydown': Phương thức xử lý sự kiện khi người dùng nhấn một phím.
│   └── Manager (Class)
#   │   └── 'Manager': Lớp quản lý việc chuyển đổi giữa các 'Mode' khác nhau.
│       ├── _modes (Property: Dict[str, Mode])
#       │   ├── '_modes': Một từ điển private, ánh xạ từ tên của chế độ tới một thể hiện của 'Mode'.
│       ├── _current (Property: Optional[Mode])
#       │   ├── '_current': Thuộc tính private, giữ tham chiếu đến 'Mode' đang hoạt động.
│       └── switch(name: str, context: Context)
#       │   └── 'switch': Phương thức để chuyển sang một 'Mode' mới bằng tên của nó. Sẽ gọi 'exit()' trên mode cũ và 'enter()' trên mode mới.
│
├── systems/
# Module 'systems': Module này đã được tái cấu trúc. Nó chứa các định nghĩa giao thức cho các system và một manager để điều khiển chúng, thay vì các hàm riêng lẻ. Mỗi system là một lớp có vòng đời riêng.
│   ├── System (Protocol)
#   │   └── 'System': Một Giao thức (Protocol) mới, định nghĩa hợp đồng chung cho tất cả các system. Điều này cho phép quản lý vòng đời và thực thi chúng một cách nhất quán.
│   │   ├── initialize(workspace: Workspace)
#   │   │   └── 'initialize': Phương thức được gọi một lần khi 'Workspace' khởi tạo. Dùng để thiết lập trạng thái ban đầu hoặc đăng ký các listener sự kiện cần thiết.
│   │   ├── update(delta: float, workspace: Workspace)
#   │   │   └── 'update': Phương thức được gọi trong mỗi chu kỳ của vòng lặp chính. 'delta' là thời gian trôi qua kể từ lần cập nhật trước. Đây là nơi chứa logic chính của system.
│   │   └── destroy(workspace: Workspace)
#   │   │   └── 'destroy': Phương thức được gọi một lần khi 'Workspace' đóng lại. Dùng để dọn dẹp tài nguyên hoặc hủy đăng ký các listener.
│   └── Manager (Class)
#   │   └── 'Manager': Một lớp mới, chịu trách nhiệm lưu trữ, quản lý và thực thi tất cả các 'System' theo một thứ tự đã được định trước.
│       ├── _systems (Property: List[System])
#       │   ├── '_systems': Một danh sách private, chứa các thể hiện của các 'System' theo đúng thứ tự thực thi.
│       ├── register(system: System)
#       │   └── 'register': Phương thức để thêm một 'System' mới vào danh sách quản lý.
│       └── update(delta: float, workspace: Workspace)
#       │   └── 'update': Phương thức được gọi bởi vòng lặp chính của 'Workspace'. Nó sẽ lặp qua danh sách '_systems' và gọi phương thức 'update()' của từng system.
│
├── rendering/
# Module 'rendering': Gói gọn tất cả logic và abstraction liên quan đến việc vẽ. Nó tách biệt 'cái gì cần vẽ' (logic trong systems) khỏi 'vẽ như thế nào' (công nghệ đồ họa).
│   ├── Viewport (Class)
#   │   └── 'Viewport': Lớp quản lý trạng thái của "camera", bao gồm vị trí, mức phóng và các phép biến đổi liên quan.
│   │   ├── transform (Property: Matrix)
#   │   │   └── 'transform': Một đối tượng 'Matrix' biểu diễn phép biến đổi tổng hợp của viewport (bao gồm cả pan và zoom), dùng để chuyển đổi tọa độ từ không gian thế giới (world space) sang không gian màn hình (screen space).
│   │   ├── pan(delta: Vector)
#   │   │   └── 'pan': Phương thức di chuyển camera bằng cách cập nhật ma trận biến đổi.
│   │   └── scale(factor: float, origin: Vector)
#   │   │   └── 'scale': Phương thức phóng to/thu nhỏ camera, cập nhật ma trận biến đổi quanh một điểm gốc ('origin').
│   ├── Renderer (Protocol)
#   │   └── 'Renderer': Một giao thức định nghĩa API chuẩn cho việc vẽ. Bất kỳ engine đồ họa nào (Canvas, WebGL, SVG) muốn được sử dụng đều phải triển khai giao thức này.
│   │   ├── clear()
#   │   │   └── 'clear': Xóa sạch bề mặt vẽ.
│   │   ├── path(data: any, transform: Matrix, style: Style)
#   │   │   └── 'path': Vẽ một đường dẫn (path) phức tạp, sử dụng dữ liệu 'data' (chuỗi SVG path), áp dụng phép biến đổi 'transform' và các thuộc tính từ 'style'.
│   │   ├── shape(data: any, transform: Matrix, style: Style)
#   │   │   └── 'shape': Vẽ một hình dạng cơ bản, sử dụng dữ liệu 'data' (ví dụ: {type: 'rect', w: 100, h: 50}), áp dụng 'transform' và 'style'.
│   │   ├── text(data: any, transform: Matrix, style: Style)
#   │   │   └── 'text': Vẽ văn bản, sử dụng dữ liệu 'data' (nội dung text, font), áp dụng 'transform' và 'style'.
│   │   └── image(data: any, transform: Matrix)
#   │   │   └── 'image': Vẽ một hình ảnh lên bề mặt, áp dụng 'transform'.
│   └── Canvas (Class implementing Renderer)
#   │   └── 'Canvas': Một lớp triển khai cụ thể của 'Renderer' cho HTML5 Canvas, dịch các lời gọi API trừu tượng thành các lệnh gọi Canvas 2D API cụ thể.
│       ├── _element (Property: any)
#       │   ├── '_element': Tham chiếu đến phần tử DOM <canvas>.
│       ├── _context (Property: any)
#       │   ├── '_context': Tham chiếu đến đối tượng CanvasRenderingContext2D.
│       ├── clear()
#       │   └── 'clear': Triển khai phương thức xóa màn hình bằng 'clearRect'.
│       ├── path(data: any, transform: Matrix, style: Style)
#       │   └── 'path': Triển khai phương thức vẽ đường dẫn.
│       ├── shape(data: any, transform: Matrix, style: Style)
#       │   └── 'shape': Triển khai phương thức vẽ hình dạng.
│       ├── text(data: any, transform: Matrix, style: Style)
#       │   └── 'text': Triển khai phương thức vẽ văn bản.
│       └── image(data: any, transform: Matrix)
#       │   └── 'image': Triển khai phương thức vẽ hình ảnh.
│
├── events/
# Module 'events': Cung cấp một hệ thống giao tiếp bất đồng bộ, cho phép các module tương tác mà không cần biết đến sự tồn tại của nhau.
│   ├── MouseData (Data Class)
#   │   └── 'MouseData': Một lớp dữ liệu để đóng gói thông tin chi tiết của một sự kiện chuột.
│   ├── Event (Class)
#   │   └── 'Event': Lớp cơ sở cho tất cả các sự kiện, chứa các thông tin chung.
│   │   ├── name (Property: str)
#   │   │   └── 'name': Tên định danh duy nhất của sự kiện, theo quy ước 'namespace:action' (ví dụ: 'mouse:down').
│   │   └── data (Property: any)
#   │   │   └── 'data': Tải trọng (payload) của sự kiện, một cấu trúc dữ liệu chứa thông tin chi tiết (ví dụ: một thể hiện của 'MouseData').
│   └── Messenger (Class)
#   │   └── 'Messenger': Lớp triển khai mẫu thiết kế Pub/Sub, đóng vai trò là trung tâm điều phối sự kiện.
│       ├── _handlers (Property: Dict[str, List[callable]])
#       │   ├── '_handlers': Một từ điển ánh xạ từ tên sự kiện tới một danh sách các hàm xử lý (callback) đã đăng ký.
│       ├── publish(event: Event)
#       │   └── 'publish': Phát đi một 'event' tới tất cả các hàm xử lý đã đăng ký lắng nghe sự kiện đó.
│       └── subscribe(name: str, handler: callable)
#       │   └── 'subscribe': Đăng ký một hàm xử lý ('handler') để được gọi khi một sự kiện có tên ('name') được phát đi.
│
├── history/
# Module 'history': Triển khai chức năng Undo/Redo bằng mẫu thiết kế Command, đảm bảo mọi hành động thay đổi trạng thái đều có thể đảo ngược.
│   ├── Command (Protocol)
#   │   └── 'Command': Một giao thức định nghĩa một hành động có thể thực thi và hoàn tác.
│   │   ├── apply(context: Context)
#   │   │   └── 'apply': Phương thức thực thi hành động, áp dụng các thay đổi lên 'context'.
│   │   └── revert(context: Context)
#   │   │   └── 'revert': Phương thức hoàn tác hành động, khôi phục 'context' về trạng thái trước khi 'apply' được gọi.
│   ├── Composite (Class implementing Command)
#   │   └── 'Composite': Một Command đặc biệt có thể chứa một danh sách các Command khác, cho phép nhóm nhiều hành động thành một thao tác undo duy nhất.
│   │   └── _commands (Property: List[Command])
#   │   │   └── '_commands': Danh sách các command con sẽ được thực thi hoặc hoàn tác theo thứ tự.
│   ├── Mutate (Class implementing Command)
#   │   └── 'Mutate': Một command cụ thể để thay đổi một thuộc tính trong component 'Dataable' của một entity.
│   │   ├── _entity (Property: Entity)
#   │   │   └── '_entity': ID của entity bị thay đổi.
│   │   ├── _property (Property: str)
#   │   │   └── '_property': Tên của thuộc tính trong 'Dataable.properties' bị thay đổi.
│   │   ├── _before (Property: Json)
#   │   │   └── '_before': Giá trị của thuộc tính trước khi thay đổi.
│   │   └── _after (Property: Json)
#   │   │   └── '_after': Giá trị của thuộc tính sau khi thay đổi.
│   └── History (Class)
#   │   └── 'History': Lớp quản lý hai ngăn xếp (stack) cho các hành động undo và redo.
│       ├── _undo (Property: List[Command])
#       │   ├── '_undo': Ngăn xếp chứa các command đã được thực thi và có thể hoàn tác.
│       ├── _redo (Property: List[Command])
#       │   ├── '_redo': Ngăn xếp chứa các command đã bị hoàn tác và có thể thực hiện lại.
│       ├── record(command: Command, context: Context)
#       │   └── 'record': Phương thức này trước tiên gọi 'apply' trên command, sau đó đẩy command vào ngăn xếp '_undo' và xóa sạch ngăn xếp '_redo'.
│       ├── undo(context: Context)
#       │   └── 'undo': Lấy command trên cùng từ '_undo', gọi 'revert' trên nó, sau đó chuyển nó sang '_redo'.
│       └── redo(context: Context)
#       │   └── 'redo': Lấy command trên cùng từ '_redo', gọi 'apply' trên nó, sau đó chuyển nó về lại '_undo'.
│
├── simulation/
# Module 'simulation': Module là bộ não thực thi của "Conversation Workflow Agent". Nó chịu trách nhiệm diễn giải và chạy logic được định nghĩa bởi sơ đồ trong 'Context', có hỗ trợ các tác vụ bất đồng bộ.
│   ├── Status (Enum)
#   │   └── 'Status': Một kiểu liệt kê (Enum) định nghĩa các kết quả có thể có sau khi một 'Runner' thực thi: SUCCESS, FAILURE, PENDING.
│   ├── Runner (Protocol)
#   │   └── 'Runner': Một Giao thức (Protocol) định nghĩa giao diện cho một đơn vị logic thực thi. Mỗi loại node (ví dụ: 'gửi tin nhắn', 'gọi API') sẽ có một 'Runner' tương ứng.
│   │   └── execute(context: Context, entity: Entity) -> Status
#   │   │   └── 'execute': Phương thức thực thi logic của một 'entity' cụ thể. Nó sẽ đọc dữ liệu từ 'Valuable.inputs', thực hiện hành động, ghi kết quả vào 'Valuable.outputs' và trả về một 'Status' để báo cáo kết quả.
│   └── Engine (Class)
#   │   └── 'Engine': Lớp điều phối chính của quá trình mô phỏng. Nó quản lý hàng đợi thực thi, tìm các node tiếp theo để chạy, và gọi các 'Runner' tương ứng.
│       ├── _runners (Property: Dict[str, Runner])
#       │   ├── '_runners': Một từ điển private, ánh xạ từ tên của một runner (được lưu trong 'Executableable.runner') tới một thể hiện của 'Runner'.
│       ├── _queue (Property: List[Entity])
#       │   ├── '_queue': Một hàng đợi private, chứa các 'Entity' ID sẵn sàng để được thực thi.
│       ├── _pending (Property: Dict[Entity, any])
#       │   ├── '_pending': Một từ điển private, theo dõi các entity đang ở trạng thái PENDING (chờ một tác vụ bất đồng bộ hoàn thành).
│       ├── step(context: Context)
#       │   └── 'step': Phương thức thực hiện một bước trong quá trình mô phỏng. Nó lấy một entity từ hàng đợi, tìm 'Runner' tương ứng và gọi 'execute'. Dựa trên 'Status' trả về, nó sẽ cập nhật 'Stateable', và tìm các entity tiếp theo để thêm vào hàng đợi.
│       └── resume(context: Context, entity: Entity, outcome: any)
#       │   └── 'resume': Phương thức được gọi bởi một tác vụ bất đồng bộ khi nó hoàn thành. Nó nhận kết quả ('outcome'), cập nhật entity đang PENDING, và thêm các entity phụ thuộc vào hàng đợi thực thi.
│
├── plugins/
# Module 'plugins': Module cung cấp một kiến trúc để mở rộng chức năng của toolkit. Plugins có thể đăng ký các component, system, runner, và mode mới, cho phép tùy biến sâu rộng mà không cần thay đổi mã nguồn lõi.
│   ├── Plugin (Protocol)
#   │   └── 'Plugin': Một Giao thức (Protocol) mà tất cả các plugin phải triển khai.
│   │   ├── name (Property: str)
#   │   │   └── 'name': Tên định danh duy nhất cho plugin.
│   │   └── load(workspace: Workspace)
#   │   │   └── 'load': Phương thức được gọi khi plugin được tải. Nó nhận vào 'workspace' để có thể đăng ký các thành phần mới vào các manager tương ứng (ví dụ: đăng ký 'Runner' mới vào 'Simulation Engine').
│   │   └── unload(workspace: Workspace)
#   │   │   └── 'unload': Phương thức được gọi khi plugin được gỡ bỏ.
│   └── Manager (Class)
#   │   └── 'Manager': Lớp chịu trách nhiệm tìm kiếm, tải, và quản lý vòng đời của các plugin.
│       ├── _plugins (Property: Dict[str, Plugin])
#       │   ├── '_plugins': Một từ điển private, lưu trữ các plugin đã được tải.
│       └── load(path: str)
#       │   └── 'load': Phương thức để tải một plugin từ một đường dẫn ('path') nhất định.
│
├── persistence/
# Module 'persistence': Module chuyên xử lý việc lưu và tải trạng thái của workspace. Nó sử dụng mẫu thiết kế Adapter để có thể hỗ trợ nhiều định dạng lưu trữ khác nhau.
│   ├── Snapshot (Data Class)
#   │   └── 'Snapshot': Một lớp dữ liệu chứa toàn bộ trạng thái có thể lưu lại của workspace tại một thời điểm.
│   │   ├── context (Property: Json)
#   │   │   └── 'context': Dữ liệu của 'Context' sau khi đã được 'serialization system' chuyển thành dạng JSON.
│   │   ├── viewport (Property: Json)
#   │   │   └── 'viewport': Dữ liệu về trạng thái của 'Viewport' (vị trí pan, mức zoom).
│   │   └── schema (Property: Json)
#   │   │   └── 'schema': Dữ liệu về 'Schema' đang được sử dụng.
│   ├── Adapter (Protocol)
#   │   └── 'Adapter': Một Giao thức (Protocol) định nghĩa giao diện cho một phương thức lưu trữ cụ thể.
│   │   ├── save(snapshot: Snapshot, path: str)
#   │   │   └── 'save': Phương thức để ghi một 'Snapshot' vào một nơi lưu trữ ('path').
│   │   └── load(path: str) -> Snapshot
#   │   │   └── 'load': Phương thức để đọc và trả về một 'Snapshot' từ nơi lưu trữ.
│   └── Manager (Class)
#   │   └── 'Manager': Lớp quản lý các 'Adapter' và điều phối các hoạt động lưu/tải.
│       ├── _adapters (Property: Dict[str, Adapter])
#       │   ├── '_adapters': Một từ điển private, ánh xạ từ một định danh (ví dụ: 'json', 'localstorage') tới một thể hiện của 'Adapter'.
│       ├── save(context: Context, path: str, format: str)
#       │   └── 'save': Phương thức cấp cao, nó sẽ tạo 'Snapshot' từ 'context', chọn 'Adapter' phù hợp dựa trên 'format', và gọi phương thức 'save' của adapter đó.
│       └── load(path: str, format: str) -> Context
#       │   └── 'load': Phương thức cấp cao, nó sẽ chọn 'Adapter', gọi 'load', sau đó tái tạo lại trạng thái của 'Context' từ 'Snapshot' nhận được.
│
├── ui/
# Module 'ui': Module chuyên dụng để quản lý trạng thái và logic của các thành phần giao diện người dùng không thuộc canvas (ví dụ: thanh công cụ, bảng thuộc tính, thông báo).
│   └── State (Class)
#   │   └── 'State': Một lớp quản lý trạng thái của UI, tách biệt khỏi 'Context'.
│       ├── tool (Property: str)
#       │   └── 'tool': Chuỗi định danh công cụ đang được chọn trên thanh công cụ (ví dụ: 'select', 'pan', 'connect').
│       ├── selection (Property: List[Entity])
#       │   └── 'selection': Một danh sách cache chứa ID của các entity đang được chọn, dùng để hiển thị thông tin trên bảng thuộc tính.
│       ├── status (Property: str)
#       │   └── 'status': Một chuỗi biểu diễn trạng thái hiện tại của ứng dụng (ví dụ: 'ready', 'saving', 'simulating').
│       ├── modal (Property: Optional[str])
#       │   └── 'modal': Một chuỗi tùy chọn, chứa tên của cửa sổ modal đang được hiển thị (ví dụ: 'settings', 'export'), hoặc 'None' nếu không có modal nào.
│       ├── notifications (Property: List[Dict])
#       │   └── 'notifications': Một danh sách các đối tượng thông báo đang chờ được hiển thị cho người dùng.
│       └── cursor (Property: str)
#       │   └── 'cursor': Một chuỗi định danh kiểu con trỏ chuột cần hiển thị (ví dụ: 'default', 'pointer', 'grabbing').
│
└── workspace/
# Module 'workspace': Điểm khởi đầu và bộ điều phối cấp cao nhất, kết nối tất cả các module lại thành một ứng dụng hoàn chỉnh. Nó đóng vai trò là một Service Locator, nơi khởi tạo và cung cấp quyền truy cập vào tất cả các hệ thống con.
    └── Workspace (Class)
#       └── 'Workspace': Lớp chính, chịu trách nhiệm khởi tạo, quản lý vòng đời và điều phối luồng dữ liệu chính của ứng dụng.
        ├── services (Property: Locator)
#           ├── 'services': Một thể hiện của 'Service Locator', chứa tất cả các dịch vụ cốt lõi của ứng dụng.
        ├── _dirty (Property: bool)
#           ├── '_dirty': Một cờ boolean private của workspace, chỉ trạng thái "có thay đổi chưa được lưu" của toàn bộ tài liệu.
        ├── running (Property: bool)
#           ├── 'running': Cờ boolean kiểm soát vòng lặp chính của ứng dụng.
        ├── setup()
#           └── 'setup': Phương thức khởi tạo tất cả các dịch vụ và hệ thống con, đăng ký chúng vào 'Service Locator', và thiết lập trạng thái ban đầu.
        ├── loop()
#           └── 'loop': Phương thức triển khai vòng lặp chính (main loop). Trong mỗi chu kỳ, nó sẽ cập nhật 'clock', xử lý các sự kiện, và gọi 'systems.update()'.
        ├── save(path: str, format: str)
#           └── 'save': Phương thức cấp cao để lưu trạng thái hiện tại của workspace. Nó sẽ ủy quyền cho 'persistence manager'.
        ├── load(path: str, format: str)
#           └── 'load': Phương thức cấp cao để tải trạng thái từ một file. Nó sẽ ủy quyền cho 'persistence manager' để tái tạo lại 'context' và các trạng thái khác.
        └── shutdown()
#           └── 'shutdown': Phương thức dọn dẹp tài nguyên và dừng vòng lặp chính một cách an toàn, gọi phương thức 'destroy()' trên tất cả các system.
